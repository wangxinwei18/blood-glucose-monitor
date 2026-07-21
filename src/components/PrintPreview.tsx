import { useRef } from 'react';
import './PrintPreview.css';
import { Translation } from '../i18n';

interface PrintPreviewProps {
  isVisible: boolean;
  onClose: () => void;
  onConfirmPrint: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  t: Translation; // 新增翻译参数
}

const PrintPreview: React.FC<PrintPreviewProps> = ({
  isVisible,
  onClose,
  onConfirmPrint,
  title,
  subtitle,
  children,
  t, // 接收翻译参数
}) => {
  const previewRef = useRef<HTMLDivElement>(null);

  if (!isVisible) return null;

  return (
    <div className="print-preview-overlay">
      <div className="print-preview-container">
        {/* 预览头部 */}
        <div className="print-preview-header no-print">
          <h3>📄 {t.print.previewTitle}</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 预览内容区域 */}
        <div className="print-preview-content" ref={previewRef}>
          {/* 打印时显示的标题 */}
          <div className="print-header print-only">
            <h2>{title}</h2>
            {subtitle && <div className="print-subtitle">{subtitle}</div>}
          </div>
          
          {/* 实际内容 */}
          {children}
        </div>

        {/* 底部操作按钮 */}
        <div className="print-preview-footer no-print">
          <div className="preview-tips">
            💡 {t.print.previewTip}
          </div>
          <div className="preview-actions">
            <button className="btn btn-secondary" onClick={onClose}>
              {t.buttons.cancel}
            </button>
            <button className="btn btn-primary" onClick={onConfirmPrint}>
              🖨️ {t.buttons.print}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintPreview;
