import React from 'react';
import { Language } from '../i18n';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLanguage, onLanguageChange }) => {
  return (
    <div className="language-switcher no-print" style={{
      position: 'fixed',
      top: '10px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      gap: '6px',
      background: 'rgba(255, 255, 255, 0.08)', // 极透明背景
      padding: '4px 8px',
      borderRadius: '20px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      backdropFilter: 'blur(15px) saturate(200%)', // 更强的毛玻璃效果
      border: '1px solid rgba(255,255,255,0.2)',
    }}>
      <button
        onClick={() => onLanguageChange(currentLanguage === 'zh' ? 'en' : 'zh')}
        title={currentLanguage === 'zh' ? 'Click to switch to English' : '点击切换为中文'}
        style={{
          padding: '5px 10px',
          border: 'none',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, rgba(66, 153, 225, 0.6), rgba(59, 130, 246, 0.6))', // 纯蓝色渐变半透明
          color: 'white',
          cursor: 'pointer',
          fontSize: '12px',
          fontWeight: '500',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 2px 8px rgba(66, 153, 225, 0.2)',
          letterSpacing: '0.5px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(66, 153, 225, 0.85), rgba(59, 130, 246, 0.85))';
          e.currentTarget.style.transform = 'scale(1.05) translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(66, 153, 225, 0.35)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(66, 153, 225, 0.6), rgba(59, 130, 246, 0.6))';
          e.currentTarget.style.transform = 'scale(1) translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(66, 153, 225, 0.2)';
        }}
      >
        {currentLanguage === 'zh' ? 'English' : '中文'}
      </button>
    </div>
  );
};

export default LanguageSwitcher;
