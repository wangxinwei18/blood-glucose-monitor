import React from 'react';
import { MonthOption, FilterMode } from '../types';
import { Translation } from '../i18n';

interface MonthFilterProps {
  months: MonthOption[];
  filterMode: FilterMode;
  selectedMonth: string;
  dateRange: { start: string; end: string };
  onModeChange: (mode: FilterMode) => void;
  onMonthChange: (month: string) => void;
  onDateRangeChange: (range: { start: string; end: string }) => void;
  onApply: () => void;
  onPrint: () => void;
  onExportImage: () => void;
  onExportPdf: () => void;
  t: Translation;
}

const MonthFilter: React.FC<MonthFilterProps> = ({
  months,
  filterMode,
  selectedMonth,
  dateRange,
  onModeChange,
  onMonthChange,
  onDateRangeChange,
  onApply,
  onPrint,
  onExportImage,
  onExportPdf,
  t,
}) => {
  // 处理日期范围变更
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStart = e.target.value;
    if (newStart) {
      const start = new Date(newStart);
      const end = new Date(start);
      end.setDate(end.getDate() + 30);
      const endStr = end.toISOString().split('T')[0];
      onDateRangeChange({ start: newStart, end: endStr });
    }
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateRangeChange({ ...dateRange, end: e.target.value });
  };

  return (
    <div className="month-selector">
      <span>📅 {t.monthFilter.label}</span>

      {/* 模式切换按钮 */}
      <div className="filter-mode-toggle">
        <button
          className={`mode-btn ${filterMode === 'month' ? 'active' : ''}`}
          onClick={() => onModeChange('month')}
        >
          {t.monthFilter.monthMode}
        </button>
        <button
          className={`mode-btn ${filterMode === 'range' ? 'active' : ''}`}
          onClick={() => onModeChange('range')}
        >
          {t.monthFilter.rangeMode}
        </button>
      </div>

      {/* 按月份模式 */}
      {filterMode === 'month' && (
        <select
          value={selectedMonth}
          onChange={(e) => onMonthChange(e.target.value)}
          style={{ minWidth: '150px' }}
          title={t.monthFilter.allMonths}
        >
          {months.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
      )}

      {/* 按30天区间模式 */}
      {filterMode === 'range' && (
        <div className="range-picker">
          <input
            type="date"
            value={dateRange.start}
            onChange={handleStartDateChange}
            title={t.monthFilter.startDate}
          />
          <span className="range-sep">~</span>
          <input
            type="date"
            value={dateRange.end}
            onChange={handleEndDateChange}
            title={t.monthFilter.endDate}
          />
          {dateRange.start && dateRange.end && (
            <span className="days-indicator">
              {Math.round(
                (new Date(dateRange.end).getTime() - new Date(dateRange.start).getTime()) /
                  (1000 * 60 * 60 * 24)
              )}{' '}
              {t.monthFilter.days}
            </span>
          )}
        </div>
      )}

      <button className="btn" onClick={onApply}>
        ✅ {t.buttons.confirm}
      </button>
      <button className="btn btn-print" onClick={onPrint}>
        {t.buttons.print}
      </button>
      <button className="btn" onClick={onExportImage}>
        {t.buttons.exportImage}
      </button>
      <button className="btn btn-primary" onClick={onExportPdf}>
        {t.buttons.exportPdf}
      </button>
    </div>
  );
};

export default MonthFilter;
