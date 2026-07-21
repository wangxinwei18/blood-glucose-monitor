import { useState, useEffect, useCallback } from 'react';
import './App.css';
import FileUpload from './components/FileUpload';
import Statistics from './components/Statistics';
import ChartView from './components/ChartView';
import DataTable from './components/DataTable';
import MonthFilter from './components/MonthFilter';
import PrintPreview from './components/PrintPreview';
import TimePointConfigDialog from './components/TimePointConfigDialog';
import HelpDialog from './components/HelpDialog';
import AboutDialog from './components/AboutDialog';
import LanguageSwitcher from './components/LanguageSwitcher';
import { ParsedData, Statistics as StatsType, MonthOption, FilterMode, TimePointConfig } from './types';
import { DEFAULT_CONFIG, loadConfig, saveConfig } from './utils/timePointRules';
import { Language, translations } from './i18n';

function App() {
  // 状态管理
  const [originalData, setOriginalData] = useState<ParsedData>({ labels: [], values: [] });
  const [filteredData, setFilteredData] = useState<ParsedData>({ labels: [], values: [] });
  const [months, setMonths] = useState<MonthOption[]>([{ value: 'all', label: ' All Data' }]);
  const [filterMode, setFilterMode] = useState<FilterMode>('month');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: '', end: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [chartKey, setChartKey] = useState(0); // 用于强制重新渲染图表
  const [showDataLabels, setShowDataLabels] = useState(false); // 控制是否显示数据标签
  const [showPrintPreview, setShowPrintPreview] = useState(false); // 控制打印预览显示
  const [showTimeConfig, setShowTimeConfig] = useState(false); // 控制时点配置对话框显示
  const [showHelp, setShowHelp] = useState(false); // 控制帮助对话框显示
  const [showAbout, setShowAbout] = useState(false); // 控制关于对话框显示
  const [language, setLanguage] = useState<Language>(() => {
    // 从localStorage读取语言设置
    const saved = localStorage.getItem('app_language') as Language;
    if (saved) return saved;
    
    // 如果没有保存的设置，检测浏览器语言
    const browserLang = navigator.language || navigator.languages?.[0] || '';
    const langLower = browserLang.toLowerCase();
    
    // 如果是中文（zh-CN, zh-TW, zh-HK等），返回中文，否则返回英文
    if (langLower.startsWith('zh')) {
      return 'zh';
    }
    return 'en';
  });
  const t = translations[language]; // 当前语言的翻译
  
  // 根据语言动态设置页面标题
  useEffect(() => {
    document.title = language === 'zh' ? '血糖监测数据分析系统' : 'Blood Glucose Monitor';
  }, [language]);
  
  const [timePointConfig, setTimePointConfig] = useState<TimePointConfig>(() => {
    return loadConfig() || DEFAULT_CONFIG;
  });

  // 监听窗口大小变化，强制图表重新渲染
  useEffect(() => {
    let resizeTimer: number;
    
    const handleResize = () => {
      // 使用防抖，避免频繁重绘
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setChartKey(prev => prev + 1);
      }, 200);
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  // 处理语言切换
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('app_language', lang);
    
    // 重新生成月份选项（根据新语言）
    if (originalData.labels.length > 0) {
      const monthOptions = generateMonthOptions(originalData, lang);
      setMonths(monthOptions);
      
      // 如果当前选中的月份是'全部数据'或第一个月份，保持选中状态
      // 否则可能需要调整
    }
    
    // 强制图表重新渲染以更新语言
    setChartKey(prev => prev + 1);
  };

  // 计算统计数据
  const calculateStats = (data: ParsedData): StatsType => {
    if (data.values.length === 0) {
      return { count: 0, average: 0, max: 0, min: 0, highCount: 0, lowCount: 0 };
    }
    
    const values = data.values;
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = sum / values.length;
    const max = Math.max(...values);
    const min = Math.min(...values);
    const highCount = values.filter(v => v > 10).length;
    const lowCount = values.filter(v => v < 3.9).length;
    
    return {
      count: values.length,
      average: avg,
      max,
      min,
      highCount,
      lowCount,
    };
  };

  // 获取数据年份（支持 YYYY/MM/DD 和 YYYY-MM-DD）
  const getDataYear = (): string => {
    if (filteredData.labels.length === 0) return '';
    const firstDate = filteredData.labels[0];
    const match = firstDate.match(/(\d{4})[\/-]/);
    return match ? match[1] : '';
  };

  // 提取年月（支持 YYYY/MM/DD 和 YYYY-MM-DD 两种格式）
  const getYearMonth = (dateTimeStr: string): string | null => {
    const m = dateTimeStr.match(/(\d{4})[\/-](\d{2})[\/-]\d{2}/);
    return m ? `${m[1]}-${m[2]}` : null;
  };

  // 生成月份选项（根据当前语言）
  const generateMonthOptions = useCallback((data: ParsedData, lang: Language): MonthOption[] => {
    const monthSet = new Set<string>();
    data.labels.forEach(label => {
      const ym = getYearMonth(label);
      if (ym) monthSet.add(ym);
    });
    
    const sortedMonths = Array.from(monthSet).sort();
    // 根据语言选择标签
    const allLabel = lang === 'zh' ? '📆 全部数据' : '📅 All Data';
    const options: MonthOption[] = [{ value: 'all', label: allLabel }];
    
    sortedMonths.forEach(m => {
      // 根据语言格式化月份标签
      const [year, month] = m.split('-');
      let label: string;
      if (lang === 'zh') {
        label = `${year}年${month}月`;
      } else {
        // English format: June 2026
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                           'July', 'August', 'September', 'October', 'November', 'December'];
        const monthIndex = parseInt(month) - 1;
        label = `${monthNames[monthIndex]} ${year}`;
      }
      options.push({
        value: m,
        label,
      });
    });
    
    return options;
  }, []);

  // 文件加载完成回调
  const handleDataLoaded = (data: ParsedData) => {
    setIsLoading(true);
    
    // 按日期排序
    const combined = data.labels.map((label, i) => ({
      label,
      value: data.values[i],
    }));
    combined.sort((a, b) => new Date(a.label).getTime() - new Date(b.label).getTime());
    
    const sortedData: ParsedData = {
      labels: combined.map(item => item.label),
      values: combined.map(item => item.value),
    };
    
    setOriginalData(sortedData);
    
    // 生成月份选项
    const monthOptions = generateMonthOptions(sortedData, language);
    setMonths(monthOptions);
    
    // 默认选择第一个月份
    if (monthOptions.length > 1) {
      const firstMonth = monthOptions[1].value;
      setSelectedMonth(firstMonth);
      filterByMonth(sortedData, firstMonth);
    } else {
      setFilteredData(sortedData);
    }
    
    // 初始化日期范围为数据的最后30天
    if (sortedData.labels.length > 0) {
      const lastDateStr = sortedData.labels[sortedData.labels.length - 1];
      const lastDatePart = getDatePart(lastDateStr);
      if (lastDatePart) {
        const end = lastDatePart;
        const start = new Date(end);
        start.setDate(start.getDate() - 30);
        const startStr = start.toISOString().split('T')[0];
        setDateRange({ start: startStr, end: end });
      }
    }
    
    setIsLoading(false);
  };

  // 获取日期部分（统一为 YYYY-MM-DD 格式）
  const getDatePart = (dateTimeStr: string): string | null => {
    const m = dateTimeStr.match(/(\d{4}[-\/]\d{2}[-\/]\d{2})/);
    return m ? m[1].replace(/\//g, '-') : null;
  };

  // 按月份筛选数据
  const filterByMonth = (data: ParsedData, month: string) => {
    if (month === 'all') {
      setFilteredData(data);
    } else {
      const filteredLabels: string[] = [];
      const filteredValues: number[] = [];
      data.labels.forEach((label, index) => {
        const labelMonth = getYearMonth(label);
        if (labelMonth === month) {
          filteredLabels.push(label);
          filteredValues.push(data.values[index]);
        }
      });
      setFilteredData({ labels: filteredLabels, values: filteredValues });
    }
  };

  // 按日期范围筛选数据
  const filterByDateRange = (data: ParsedData, start: string, end: string) => {
    if (!start || !end) {
      setFilteredData(data);
      return;
    }
    const startDate = new Date(start + 'T00:00:00');
    const endDate = new Date(end + 'T23:59:59');
    
    const filteredLabels: string[] = [];
    const filteredValues: number[] = [];
    data.labels.forEach((label, index) => {
      const datePart = getDatePart(label);
      if (datePart) {
        const d = new Date(datePart + 'T00:00:00');
        if (d >= startDate && d <= endDate) {
          filteredLabels.push(label);
          filteredValues.push(data.values[index]);
        }
      }
    });
    setFilteredData({ labels: filteredLabels, values: filteredValues });
  };

  // 应用筛选
  const handleApplyFilter = () => {
    if (filterMode === 'month') {
      filterByMonth(originalData, selectedMonth);
    } else {
      filterByDateRange(originalData, dateRange.start, dateRange.end);
    }
  };

  // 获取筛选范围的显示文本
  const getFilterRangeText = (): string => {
    if (filterMode === 'month') {
      if (selectedMonth === 'all') return language === 'zh' ? '全部数据' : 'All Data';
      const [year, month] = selectedMonth.split('-');
      if (language === 'zh') return year + '年' + month + '月';
      const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                         'July', 'August', 'September', 'October', 'November', 'December'];
      return monthNames[parseInt(month) - 1] + ' ' + year;
    } else {
      if (!dateRange.start && !dateRange.end) return language === 'zh' ? '全部数据' : 'All Data';
      const days = Math.round(
        (new Date(dateRange.end).getTime() - new Date(dateRange.start).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (language === 'zh') return dateRange.start + ' ~ ' + dateRange.end + '(' + days + '天)';
      return dateRange.start + ' ~ ' + dateRange.end + ' (' + days + ' days)';
    }
  };

  // 打印功能 - 显示预览
  const handlePrint = () => {
    console.log('=== Opening print preview ===');
    
    // 启用图表数据标签
    setShowDataLabels(true);
    setChartKey((prev: number) => prev + 1);
    
    // 延迟一下确保DOM更新和数据标签生效，然后显示预览
    setTimeout(() => {
      setShowPrintPreview(true);
    }, 300);
  };

  // 关闭打印预览
  const handleClosePrintPreview = () => {
    console.log('=== Closing print preview ===');
    setShowPrintPreview(false);
    
    // 恢复数据标签状态
    setTimeout(() => {
      setShowDataLabels(false);
      setChartKey((prev: number) => prev + 1);
    }, 100);
  };

  // 执行实际打印
  const handleConfirmPrint = () => {
    console.log('=== Executing print ===');
    // 关闭预览窗口
    setShowPrintPreview(false);
    
    // 延迟一下确保预览已关闭，然后调用系统打印
    setTimeout(() => {
      window.print();
      
      // 打印完成后恢复数据标签状态
      setTimeout(() => {
        setShowDataLabels(false);
        setChartKey((prev: number) => prev + 1);
      }, 500);
    }, 300);
  };
  
  // 打开时点配置对话框
  const handleOpenTimeConfig = () => {
    setShowTimeConfig(true);
  };
  
  // 保存时点配置
  const handleSaveTimeConfig = (newConfig: TimePointConfig) => {
    setTimePointConfig(newConfig);
    saveConfig(newConfig);
    setShowTimeConfig(false);
  };
  
  // 打开帮助对话框
  const handleOpenHelp = () => {
    setShowHelp(true);
  };
  
  // 打开关于对话框
  const handleOpenAbout = () => {
    setShowAbout(true);
  };

  // 导出图表为图片
  const handleExportImage = () => {
    console.log('=== Starting chart image export ===');
    
    // 启用图表数据标签
    setShowDataLabels(true);
    setChartKey((prev: number) => prev + 1); // 强制重新渲染
    
    // 延迟一下确保DOM更新和数据标签生效
    setTimeout(() => {
      const canvas = document.querySelector('.chart-container canvas') as HTMLCanvasElement;
      if (canvas) {
        const link = document.createElement('a');
        // 根据语言设置文件名
        const fileName = language === 'zh' ? '血糖趋势图.png' : 'blood_glucose_trend.png';
        link.download = fileName;
        link.href = canvas.toDataURL();
        link.click();
        
        console.log('Chart image exported successfully');
        
        // 导出后恢复（隐藏数据标签）
        setTimeout(() => {
          console.log('Disabling data labels after export');
          setShowDataLabels(false);
          setChartKey((prev: number) => prev + 1); // 再次强制重新渲染
        }, 300);
      } else {
        console.error('Canvas not found');
        // 即使失败也要恢复状态
        setShowDataLabels(false);
        setChartKey((prev: number) => prev + 1);
      }
    }, 300);
  };

  // 导出为PDF（使用浏览器打印功能，支持中文）
  const handleExportPdf = () => {
    console.log('=== Starting PDF export ===');
    
    // 更新打印头部信息
    updatePrintHeader();
    
    // 启用图表数据标签：通过状态切换，强制重新渲染图表
    setShowDataLabels(true);
    setChartKey(prev => prev + 1); // 强制重新渲染
    
    // 延迟一下确保DOM更新和数据标签生效
    setTimeout(() => {
      console.log('Opening print dialog...');
      window.print();
      // 打印后恢复
      setTimeout(() => {
        console.log('Disabling data labels after print');
        setShowDataLabels(false);
        setChartKey(prev => prev + 1); // 再次强制重新渲染
      }, 500);
    }, 300);
  };

  // 更新打印头部
  const updatePrintHeader = () => {
    const printSubtitle = document.querySelector('.print-subtitle') as HTMLElement;
    if (printSubtitle) {
      const recordCount = filteredData.labels.length;
      const recordText = language === 'zh' ? `（共 ${recordCount} 条记录）` : ` (${recordCount} records)`;
      printSubtitle.textContent = getFilterRangeText() + recordText;
    }
  };

  const stats = calculateStats(filteredData);
  const year = getDataYear();

  return (
    <div className="container">
      {/* 语言切换器 */}
      <LanguageSwitcher currentLanguage={language} onLanguageChange={handleLanguageChange} />
      
      {/* 屏幕标题 */}
      <div className="screen-title">
        <h1>🩸 {t.app.title}</h1>
        <div className="subtitle">{t.app.subtitle}</div>
      </div>

      {/* 打印时显示的标题 */}
      <div className="print-header" style={{ display: 'none' }}>
        <h2>{t.print.header}</h2>
        <div className="print-subtitle">
          {getFilterRangeText()}
          {language === 'zh' ? `（共 ${filteredData.labels.length} 条记录）` : ` (${filteredData.labels.length} records)`}
        </div>
      </div>

      {/* 文件上传区域 */}
      <FileUpload 
        onDataLoaded={handleDataLoaded} 
        onOpenTimeConfig={handleOpenTimeConfig}
        onOpenHelp={handleOpenHelp}
        onOpenAbout={handleOpenAbout}
        t={t}
      />

      {/* 数据内容区域 */}
      {filteredData.labels.length > 0 && (
        <div id="dataContent">
          {/* 月份筛选器 */}
          <MonthFilter
            months={months}
            filterMode={filterMode}
            selectedMonth={selectedMonth}
            dateRange={dateRange}
            onModeChange={setFilterMode}
            onMonthChange={setSelectedMonth}
            onDateRangeChange={setDateRange}
            onApply={handleApplyFilter}
            onPrint={handlePrint}
            onExportImage={handleExportImage}
            onExportPdf={handleExportPdf}
            t={t}
          />

          {/* 当前范围显示 */}
          <div className="range-wrapper">
            <div className="current-range">
              📊 {getFilterRangeText()}
              {language === 'zh' ? `（共 ${filteredData.labels.length} 条记录）` : ` (${filteredData.labels.length} records)`}
            </div>
          </div>

          {/* 统计卡片 */}
          <Statistics stats={stats} t={t} />

          {/* 图表 */}
          <ChartView
            key={chartKey}
            labels={filteredData.labels}
            values={filteredData.values}
            year={year}
            showDataLabels={showDataLabels}
            t={t}
          />

          {/* 数据表格 */}
          <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>📋 {t.table.detailRecords}</h3>
          <DataTable
            labels={filteredData.labels}
            values={filteredData.values}
            timePointConfig={timePointConfig}
            t={t}
            language={language}
          />
        </div>
      )}

      {/* 提示信息 */}
      <div className="template-note">
        <strong>{t.app.quickStart}</strong><br />
        {t.app.tips.map((tip, idx) => (
          <span key={idx}>{tip}<br /></span>
        ))}
      </div>

      <div className="footer">
        {t.app.footer}
      </div>

      {/* 加载动画 */}
      {isLoading && (
        <div className="loading-overlay active">
          <div className="loading-content">
            <div className="loading-spinner"></div>
            <div className="loading-text">正在加载数据，请稍候...</div>
          </div>
        </div>
      )}

      {/* 打印预览 */}
      <PrintPreview
        isVisible={showPrintPreview}
        onClose={handleClosePrintPreview}
        onConfirmPrint={handleConfirmPrint}
        title={t.print.header}
        subtitle={getFilterRangeText() + (language === 'zh' ? `（共 ${filteredData.labels.length} 条记录）` : ` (${filteredData.labels.length} records)`)}
        t={t}
      >
        <div id="printContent">
          {/* 统计卡片 */}
          <Statistics stats={stats} t={t} />

          {/* 图表 */}
          <ChartView
            key={chartKey}
            labels={filteredData.labels}
            values={filteredData.values}
            year={year}
            showDataLabels={showDataLabels}
            t={t}
          />

          {/* 数据表格 */}
          <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>📋 {t.table.detailRecords}</h3>
          <DataTable
            labels={filteredData.labels}
            values={filteredData.values}
            timePointConfig={timePointConfig}
            t={t}
            language={language}
          />
        </div>
      </PrintPreview>
      
      {/* 时点配置对话框 */}
      <TimePointConfigDialog
        isVisible={showTimeConfig}
        onClose={() => setShowTimeConfig(false)}
        onSave={handleSaveTimeConfig}
        currentConfig={timePointConfig}
        t={t}
      />
      
      {/* 帮助对话框 */}
      <HelpDialog
        isVisible={showHelp}
        onClose={() => setShowHelp(false)}
        t={t}
      />
      
      {/* 关于对话框 */}
      <AboutDialog
        isVisible={showAbout}
        onClose={() => setShowAbout(false)}
        t={t}
      />
    </div>
  );
}

export default App;
