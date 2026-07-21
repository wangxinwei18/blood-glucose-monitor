import React from 'react';
import './HelpDialog.css';
import { Translation } from '../i18n';

interface HelpDialogProps {
  isVisible: boolean;
  onClose: () => void;
  t: Translation;
}

const HelpDialog: React.FC<HelpDialogProps> = ({ isVisible, onClose, t }) => {
  if (!isVisible) return null;

  return (
    <div className="help-overlay" onClick={onClose}>
      <div className="help-dialog" onClick={(e) => e.stopPropagation()}>
        {/* 头部 */}
        <div className="help-header">
          <div>
            <h3>📖 {t.help.title}</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', opacity: 0.9 }}>
              {t.app.subtitle}
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* 内容区域 */}
        <div className="help-body">
          {/* 快速开始 */}
          <section className="help-section">
            <h4>🚀 {t.help.sections.quickStart.title}</h4>
            <ol>
              {t.help.sections.quickStart.content.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ol>
          </section>

          {/* 功能说明 */}
          <section className="help-section">
            <h4>️ {t.help.sections.features.title}</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {t.help.sections.features.items.map((item, idx) => (
                <li key={idx} style={{ marginBottom: '8px' }}>{item}</li>
              ))}
            </ul>
          </section>

          {/* 操作提示 */}
          <section className="help-section">
            <h4>💡 {t.help.sections.dataImport.tips[0].replace('• ', '')}</h4>
            <ul>
              {t.help.sections.dataImport.tips.map((tip, idx) => (
                <li key={idx}>{tip.replace('• ', '')}</li>
              ))}
            </ul>
          </section>

          {/* 常见问题 */}
          <section className="help-section">
            <h4>❓ {t.help.sections.faq.title}</h4>
            {t.help.sections.faq.items.map((faq, idx) => (
              <div className="faq-item" key={idx}>
                <strong>{faq.q}</strong>
                <p>{faq.a}</p>
              </div>
            ))}
          </section>

          {/* 技术支持 */}
          <section className="help-section">
            <h4>🔧 {t.about.contact.split(':')[0]}</h4>
            <p>{t.about.contact}</p>
            <p>{t.about.author}</p>
          </section>
        </div>

        {/* 底部按钮 */}
        <div className="help-footer">
          <button className="btn btn-primary" onClick={onClose}>
            ✓ {t.buttons.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpDialog;
