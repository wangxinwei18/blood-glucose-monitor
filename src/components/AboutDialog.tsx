import './AboutDialog.css';
import { Translation } from '../i18n';

interface AboutDialogProps {
  isVisible: boolean;
  onClose: () => void;
  t: Translation; // 新增翻译参数
}

const AboutDialog: React.FC<AboutDialogProps> = ({ isVisible, onClose, t }) => {
  if (!isVisible) return null;

  return (
    <div className="about-overlay" onClick={onClose}>
      <div className="about-dialog" onClick={(e) => e.stopPropagation()}>
        {/* 头部 */}
        <div className="about-header">
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* 内容区域 */}
        <div className="about-body">
          {/* Logo和标题 */}
          <div className="about-logo">
            <h2>{t.about.title}</h2>
            <p className="version">{t.about.version}</p>
          </div>

          {/* 分隔线 */}
          <div className="divider"></div>

          {/* 简介 */}
          <div className="about-description">
            <p>{t.about.description}</p>
          </div>

          {/* 功能特性 */}
          <div className="about-features">
            <h4>{t.about.coreFeatures}</h4>
            <ul>
              {t.about.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>

          {/* 技术栈 */}
          <div className="about-tech">
            <h4>{t.about.techStackTitle}</h4>
            <div className="tech-tags">
              <span className="tag">React 18.3</span>
              <span className="tag">TypeScript</span>
              <span className="tag">Vite 4.5</span>
              <span className="tag">Chart.js</span>
              <span className="tag">Electron</span>
            </div>
          </div>

          {/* 版权信息 */}
          <div className="about-copyright">
            <p><strong>{t.about.copyright}</strong></p>
            <p>{t.about.allRightsReserved}</p>
            <p style={{ marginTop: '8px', fontSize: '13px' }}>
              📧 {t.about.contact}
            </p>
            <p style={{ marginTop: '12px', fontSize: '12px', color: '#999' }}>
              {t.about.disclaimer.line1}<br />
              {t.about.disclaimer.line2}
            </p>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="about-footer">
          <button className="btn btn-primary" onClick={onClose}>
            {t.buttons.confirm}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutDialog;
