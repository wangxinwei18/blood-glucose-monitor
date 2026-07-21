import { useState, useEffect } from 'react';
import './TimePointConfigDialog.css';
import { TimePointConfig } from '../types';
import { Translation } from '../i18n';
import { PRESET_TEMPLATES, DEFAULT_CONFIG, saveConfig } from '../utils/timePointRules';

interface TimePointConfigDialogProps {
  isVisible: boolean;
  onClose: () => void;
  onSave: (config: TimePointConfig) => void;
  currentConfig?: TimePointConfig;
  t: Translation; // 新增翻译参数
}

const TimePointConfigDialog: React.FC<TimePointConfigDialogProps> = ({
  isVisible,
  onClose,
  onSave,
  currentConfig,
  t, // 接收翻译参数
}) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('standard');
  const [config, setConfig] = useState<TimePointConfig>(currentConfig || DEFAULT_CONFIG);
  const [isCustomMode, setIsCustomMode] = useState(false);

  // 当预设模板改变时更新配置
  useEffect(() => {
    if (!isCustomMode && selectedPreset !== 'custom') {
      const template = PRESET_TEMPLATES.find(t => t.id === selectedPreset);
      if (template) {
        setConfig(template.config);
      }
    }
  }, [selectedPreset, isCustomMode]);

  // 当切换到自定义模式时
  const handlePresetChange = (presetId: string) => {
    setSelectedPreset(presetId);
    if (presetId === 'custom') {
      setIsCustomMode(true);
    } else {
      setIsCustomMode(false);
    }
  };

  // 更新规则
  const updateRule = (key: keyof TimePointConfig, updates: Partial<any>) => {
    setConfig(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        ...updates,
      },
    }));
  };

  // 保存配置
  const handleSave = () => {
    saveConfig(config);
    onSave(config);
    onClose();
  };

  // 重置为默认
  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setSelectedPreset('standard');
    setIsCustomMode(false);
  };

  if (!isVisible) return null;

  return (
    <div className="timepoint-config-overlay">
      <div className="timepoint-config-dialog">
        {/* 头部 */}
        <div className="timepoint-config-header">
          <div>
            <h3>⏰ {t.buttons.timeConfig.replace('⚙️ ', '')}</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', opacity: 0.9 }}>
              {t.timePointConfig.description}
            </p>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {/* 内容区域 */}
        <div className="timepoint-config-body">
          {/* 预设模板选择 */}
          <div className="preset-section">
            <h4>📋 {t.timePointConfig.ruleList}</h4>
            <div className="preset-options">
              {PRESET_TEMPLATES.map(template => {
                // 获取翻译后的模板信息
                const getTranslatedTemplateInfo = (templateId: string) => {
                  if (templateId === 'custom') {
                    return {
                      name: t.timePointConfig.templates.late.name.replace('晚睡型', '自定义').replace('Night Owl', 'Custom'),
                      description: t.timePointConfig.templates.late.description.replace('适合晚睡人群（8-9点起床，23-24点睡觉）', '完全自定义所有规则').replace('For night owls (wake up 8-9 AM, sleep 11 PM-midnight)', 'Fully customize all rules'),
                    };
                  }
                                
                  const templateData = t.timePointConfig.templates[templateId as keyof typeof t.timePointConfig.templates];
                  if (!templateData) return null;
                                
                  return {
                    name: templateData.name,
                    description: templateData.description,
                  };
                };
              
                // 为非自定义模板生成详细说明
                const getTemplateDetails = (templateId: string) => {
                  if (templateId === 'custom') return null;
                                
                  const templateData = t.timePointConfig.templates[templateId as keyof typeof t.timePointConfig.templates];
                  if (!templateData) return null;
                  
                  // 类型保护：检查是否有 details 属性
                  if (!('details' in templateData)) return null;
                  
                  const details = templateData.details;
                                 
                  return (
                    <div className="preset-details">
                      <div className="detail-item">{details.fasting}</div>
                      <div className="detail-item">{details.afterBreakfast}</div>
                      <div className="detail-item">{details.beforeLunch}</div>
                      <div className="detail-item">{details.afterLunch}</div>
                      <div className="detail-item">{details.beforeDinner}</div>
                      <div className="detail-item">{details.afterDinner}</div>
                      <div className="detail-item">{details.bedtime}</div>
                      <div className="detail-item">{details.night}</div>
                    </div>
                  );
                };
              
                const translatedInfo = getTranslatedTemplateInfo(template.id);
              
                return (
                  <label key={template.id} className={`preset-option ${selectedPreset === template.id ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="preset"
                      value={template.id}
                      checked={selectedPreset === template.id}
                      onChange={() => handlePresetChange(template.id)}
                    />
                    <div className="preset-info">
                      <div className="preset-name">{translatedInfo?.name || template.name}</div>
                      <div className="preset-desc">{translatedInfo?.description || template.description}</div>
                      {selectedPreset === template.id && template.id !== 'custom' && (
                        getTemplateDetails(template.id)
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 自定义规则（仅在自定义模式或编辑时显示） */}
          {(isCustomMode || selectedPreset === 'custom') && (
            <div className="custom-rules-section">
              <h4>⚙️ {t.buttons.edit}</h4>
              
              {/* 空腹 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.fasting.enabled}
                      onChange={(e) => updateRule('fasting', { enabled: e.target.checked })}
                    />
                    <span>🌅 {t.timePoints.fasting}</span>
                  </label>
                </div>
                {config.fasting.enabled && (
                  <div className="rule-details">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.fasting.timeStart || '06:00'}
                        onChange={(e) => updateRule('fasting', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.fasting.timeEnd || '10:00'}
                        onChange={(e) => updateRule('fasting', { timeEnd: e.target.value })}
                      />
                    </div>
                    <label className="rule-checkbox">
                      <input
                        type="checkbox"
                        checked={config.fasting.isFirstMeasurement || false}
                        onChange={(e) => updateRule('fasting', { isFirstMeasurement: e.target.checked })}
                      />
                      <span>{t.timePointConfig.mustBeFirst}</span>
                    </label>
                  </div>
                )}
              </div>

              {/* 早餐后 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.afterBreakfast.enabled}
                      onChange={(e) => updateRule('afterBreakfast', { enabled: e.target.checked })}
                    />
                    <span>🍽️ {t.timePoints.afterBreakfast}</span>
                  </label>
                </div>
                {config.afterBreakfast.enabled && (
                  <div className="rule-details rule-details-with-minutes">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.afterBreakfast.timeStart || '08:00'}
                        onChange={(e) => updateRule('afterBreakfast', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.afterBreakfast.timeEnd || '11:00'}
                        onChange={(e) => updateRule('afterBreakfast', { timeEnd: e.target.value })}
                      />
                    </div>
                    <div className="minutes-after-right">
                      <span>{t.timePointConfig.minutesAfterMeal}</span>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        value={config.afterBreakfast.minutesAfterMeal || 120}
                        onChange={(e) => updateRule('afterBreakfast', { minutesAfterMeal: parseInt(e.target.value) })}
                      />
                      <span>{t.timePointConfig.minutes}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 午餐前 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.beforeLunch.enabled}
                      onChange={(e) => updateRule('beforeLunch', { enabled: e.target.checked })}
                    />
                    <span>🍜 {t.timePoints.beforeLunch}</span>
                  </label>
                </div>
                {config.beforeLunch.enabled && (
                  <div className="rule-details">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.beforeLunch.timeStart || '11:30'}
                        onChange={(e) => updateRule('beforeLunch', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.beforeLunch.timeEnd || '13:00'}
                        onChange={(e) => updateRule('beforeLunch', { timeEnd: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 午餐后 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.afterLunch.enabled}
                      onChange={(e) => updateRule('afterLunch', { enabled: e.target.checked })}
                    />
                    <span>🍽️ {t.timePoints.afterLunch}</span>
                  </label>
                </div>
                {config.afterLunch.enabled && (
                  <div className="rule-details rule-details-with-minutes">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.afterLunch.timeStart || '13:00'}
                        onChange={(e) => updateRule('afterLunch', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.afterLunch.timeEnd || '15:00'}
                        onChange={(e) => updateRule('afterLunch', { timeEnd: e.target.value })}
                      />
                    </div>
                    <div className="minutes-after-right">
                      <span>{t.timePointConfig.minutesAfterMeal}</span>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        value={config.afterLunch.minutesAfterMeal || 120}
                        onChange={(e) => updateRule('afterLunch', { minutesAfterMeal: parseInt(e.target.value) })}
                      />
                      <span>{t.timePointConfig.minutes}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 晚餐前 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.beforeDinner.enabled}
                      onChange={(e) => updateRule('beforeDinner', { enabled: e.target.checked })}
                    />
                    <span>🍲 {t.timePoints.beforeDinner}</span>
                  </label>
                </div>
                {config.beforeDinner.enabled && (
                  <div className="rule-details">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.beforeDinner.timeStart || '17:30'}
                        onChange={(e) => updateRule('beforeDinner', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.beforeDinner.timeEnd || '19:00'}
                        onChange={(e) => updateRule('beforeDinner', { timeEnd: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 晚餐后 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.afterDinner.enabled}
                      onChange={(e) => updateRule('afterDinner', { enabled: e.target.checked })}
                    />
                    <span>🍽️ {t.timePoints.afterDinner}</span>
                  </label>
                </div>
                {config.afterDinner.enabled && (
                  <div className="rule-details rule-details-with-minutes">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.afterDinner.timeStart || '19:00'}
                        onChange={(e) => updateRule('afterDinner', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.afterDinner.timeEnd || '21:00'}
                        onChange={(e) => updateRule('afterDinner', { timeEnd: e.target.value })}
                      />
                    </div>
                    <div className="minutes-after-right">
                      <span>{t.timePointConfig.minutesAfterMeal}</span>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        value={config.afterDinner.minutesAfterMeal || 120}
                        onChange={(e) => updateRule('afterDinner', { minutesAfterMeal: parseInt(e.target.value) })}
                      />
                      <span>{t.timePointConfig.minutes}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* 睡前 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.bedtime.enabled}
                      onChange={(e) => updateRule('bedtime', { enabled: e.target.checked })}
                    />
                    <span>😴 {t.timePoints.bedtime}</span>
                  </label>
                </div>
                {config.bedtime.enabled && (
                  <div className="rule-details">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.bedtime.timeStart || '21:00'}
                        onChange={(e) => updateRule('bedtime', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.bedtime.timeEnd || '23:00'}
                        onChange={(e) => updateRule('bedtime', { timeEnd: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 夜间 */}
              <div className="rule-item">
                <div className="rule-header">
                  <label className="rule-enable">
                    <input
                      type="checkbox"
                      checked={config.night.enabled}
                      onChange={(e) => updateRule('night', { enabled: e.target.checked })}
                    />
                    <span>🌙 {t.timePoints.night}</span>
                  </label>
                </div>
                {config.night.enabled && (
                  <div className="rule-details">
                    <div className="time-range">
                      <span>{t.timePointConfig.startTime} - </span>
                      <input
                        type="time"
                        value={config.night.timeStart || '23:00'}
                        onChange={(e) => updateRule('night', { timeStart: e.target.value })}
                      />
                      <span>-</span>
                      <input
                        type="time"
                        value={config.night.timeEnd || '06:00'}
                        onChange={(e) => updateRule('night', { timeEnd: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 提示信息 */}
          <div className="config-tips">
            💡 <strong>{t.timePointConfig.tip}：</strong>
            <ul>
              <li>{t.timePointConfig.tips.autoDetect}</li>
              <li>{t.timePointConfig.tips.keepOriginal}</li>
              <li>{t.timePointConfig.tips.manualEdit}</li>
              <li>{t.timePointConfig.tips.autoSave}</li>
            </ul>
          </div>
        </div>

        {/* 底部按钮 */}
        <div className="timepoint-config-footer">
          <button className="btn btn-secondary" onClick={handleReset}>
            🔄 {t.buttons.reset}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            {t.buttons.cancel}
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            💾 {t.buttons.save}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimePointConfigDialog;
