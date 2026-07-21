import React, { useRef, useState } from 'react';
import { parseFile } from '../utils/fileParser';
import { ParsedData } from '../types';
import { Translation } from '../i18n';

interface FileUploadProps {
  onDataLoaded: (data: ParsedData) => void;
  onOpenTimeConfig?: () => void; // 新增：打开时点配置对话框的回调
  onOpenHelp?: () => void; // 新增：打开帮助对话框的回调
  onOpenAbout?: () => void; // 新增：打开关于对话框的回调
  t: Translation; // 国际化翻译对象
}

const FileUpload: React.FC<FileUploadProps> = ({ onDataLoaded, onOpenTimeConfig, onOpenHelp, onOpenAbout, t }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false); // 加载状态
  const [error, setError] = useState<string>(''); // 错误信息
  const [showPasteHint, setShowPasteHint] = useState(true); // 显示粘贴提示

  // 支持的 MIME 类型和扩展名
  const ALLOWED_EXTENSIONS = ['.xlsx', '.xls', '.csv', '.txt'];
  const ALLOWED_MIME_TYPES = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'application/vnd.ms-excel', // .xls
    'text/csv', // .csv
    'text/plain', // .txt
  ];

  // 验证文件格式
  const validateFile = (file: File): string | null => {
    // 检查文件大小（限制为 50MB）
    if (file.size > 50 * 1024 * 1024) {
      return t.upload.errors.fileTooLarge;
    }

    // 检查文件扩展名
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return t.upload.errors.unsupportedFormat(extension, ALLOWED_EXTENSIONS.join('、'));
    }

    // 检查 MIME 类型（可选，某些浏览器可能不准确）
    if (file.type && !ALLOWED_MIME_TYPES.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv|txt)$/i)) {
      return t.upload.errors.mimeTypeMismatch;
    }

    return null; // 验证通过
  };

  // 处理文件选择
  const handleFileSelect = async (file: File) => {
    // 清除之前的错误
    setError('');

    // 验证文件
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      setFileName('');
      return;
    }

    try {
      setIsLoading(true); // 开始加载
      setFileName(file.name);
      
      // 模拟延迟以显示加载动画（对于小文件）
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const data = await parseFile(file);
      
      // 验证解析结果
      if (!data || !data.labels || !data.values || data.labels.length === 0) {
        throw new Error(t.upload.errors.noValidData);
      }
      
      onDataLoaded(data);
      setIsLoading(false); // 加载完成
    } catch (error) {
      console.error('解析文件失败:', error);
      setIsLoading(false); // 加载失败
      
      // 友好的错误提示
      let errorMessage = t.upload.errorTitle;
      
      if (error instanceof Error) {
        if (error.message.includes('未找到') || error.message.includes('not found')) {
          errorMessage = t.upload.errors.wrongFormat;
        } else if (error.message.includes('格式') || error.message.includes('format')) {
          errorMessage = t.upload.errors.wrongFormat;
        } else if (error.message.includes('空') || error.message.includes('无效') || error.message.includes('empty') || error.message.includes('invalid')) {
          errorMessage = t.upload.errors.emptyOrInvalid;
        } else {
          errorMessage = t.upload.errors.parseFailed(error.message);
        }
      }
      
      setError(errorMessage);
      setFileName('');
      
      // 3秒后自动清除错误
      setTimeout(() => setError(''), 3000);
    }
  };

  // 点击按钮选择文件
  const handleClick = () => {
    fileInputRef.current?.click();
  };

  // 文件输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    // 清空 input，允许重复选择同一文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // 拖拽事件
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  // 处理粘贴事件 - 支持直接粘贴文本数据
  const handlePaste = async (e: React.ClipboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // 清除之前的错误
    setError('');
    
    try {
      // 获取剪贴板中的文本
      const pasteText = e.clipboardData.getData('text');
      
      if (!pasteText || pasteText.trim().length === 0) {
        setError(t.upload.errors.clipboardEmpty);
        setTimeout(() => setError(''), 3000);
        return;
      }
      
      setIsLoading(true);
      setFileName(t.upload.pastedData);
      setShowPasteHint(false);
      
      // 模拟延迟以显示加载动画
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // 将文本转换为Blob对象，然后使用现有的解析器
      const blob = new Blob([pasteText], { type: 'text/plain' });
      const file = new File([blob], 'pasted_data.txt', { type: 'text/plain' });
      
      const data = await parseFile(file);
      
      // 验证解析结果
      if (!data || !data.labels || !data.values || data.labels.length === 0) {
        throw new Error(t.upload.errors.noGlucoseData);
      }
      
      onDataLoaded(data);
      setIsLoading(false);
      
      // 成功提示（可选）
      console.log(`✅ 成功导入 ${data.labels.length} 条数据`);
    } catch (error) {
      console.error('解析粘贴数据失败:', error);
      setIsLoading(false);
      
      let errorMessage = t.upload.errorTitle;
      
      if (error instanceof Error) {
        if (error.message.includes('未找到') || error.message.includes('not found')) {
          errorMessage = t.upload.errors.noGlucoseData;
        } else if (error.message.includes('格式') || error.message.includes('format')) {
          errorMessage = t.upload.errors.invalidDataFormat;
        } else {
          errorMessage = t.upload.errors.parseFailed(error.message);
        }
      }
      
      setError(errorMessage);
      setFileName('');
      
      // 3秒后自动清除错误
      setTimeout(() => setError(''), 3000);
    }
  };

  return (
    <div
      className={`upload-area ${isDragOver ? 'drag-over' : ''} ${isLoading ? 'loading' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onPaste={handlePaste}
      tabIndex={0} // 使div可以接收键盘事件
      style={{ outline: 'none' }} // 移除焦点边框
    >
      {/* 加载动画 */}
      {isLoading ? (
        <>
          <div className="loading-spinner" style={{ fontSize: '44px', animation: 'spin 1s linear infinite' }}>
            
          </div>
          <div style={{ margin: '10px 0', fontWeight: 'bold', color: '#667eea' }}>
            {t.upload.parsing}
          </div>
          <div style={{ fontSize: '11px', color: '#7f8c8d' }}>
            {t.upload.pleaseWait}
          </div>
        </>
      ) : error ? (
        /* 错误提示 */
        <>
          <div style={{ fontSize: '44px' }}>❌</div>
          <div style={{ margin: '10px 0', color: '#e53e3e', fontWeight: 'bold' }}>
            {error}
          </div>
          <div style={{ fontSize: '11px', color: '#7f8c8d' }}>
            {t.upload.checkFormat}
          </div>
        </>
      ) : (
        /* 正常状态 */
        <>
          <div style={{ fontSize: '44px' }}>{fileName ? '✅' : ''}</div>
          <div style={{ margin: '10px 0' }}>
            {fileName ? `${t.upload.selected}: ${fileName}` : t.upload.placeholder}
          </div>
          <div style={{ fontSize: '11px', color: '#7f8c8d' }}>
            {t.upload.supportedFormats}
          </div>
          {showPasteHint && !fileName && (
            <div style={{ 
              marginTop: '8px', 
              fontSize: '11px', 
              color: '#667eea',
              background: '#f0f4ff',
              padding: '6px 12px',
              borderRadius: '6px',
              display: 'inline-block'
            }}>
              {t.upload.pasteHint}
            </div>
          )}
        </>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls,.csv,.txt"
        style={{ display: 'none' }}
        onChange={handleInputChange}
        disabled={isLoading} // 加载时禁用
      />
      
      {!isLoading && (
        <button 
          className="btn" 
          style={{ marginTop: '15px' }} 
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
        >
          {t.upload.selectButton}
        </button>
      )}
      
      {/* 时点配置按钮 */}
      {onOpenTimeConfig && !isLoading && (
        <button
          className="btn"
          style={{ 
            marginTop: '10px',
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            color: 'white',
            border: 'none',
            boxShadow: '0 2px 8px rgba(72, 187, 120, 0.3)',
          }}
          onClick={(e) => {
            e.stopPropagation();
            onOpenTimeConfig();
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(72, 187, 120, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(72, 187, 120, 0.3)';
          }}
        >
          {t.buttons.timeConfig}
        </button>
      )}
      
      {/* 帮助和关于按钮 */}
      {!isLoading && (
        <div style={{ 
          marginTop: '10px', 
          display: 'flex', 
          gap: '10px',
          justifyContent: 'center'
        }}>
          {onOpenHelp && (
            <button
              className="btn btn-secondary btn-small"
              onClick={(e) => {
                e.stopPropagation();
                onOpenHelp();
              }}
              title={t.app.title.includes('血糖') ? '查看使用指南' : 'View Help Guide'}
            >
              {t.buttons.help}
            </button>
          )}
          {onOpenAbout && (
            <button
              className="btn btn-secondary btn-small"
              onClick={(e) => {
                e.stopPropagation();
                onOpenAbout();
              }}
              title={t.app.title.includes('血糖') ? '关于本软件' : 'About This Software'}
            >
              {t.buttons.about}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
