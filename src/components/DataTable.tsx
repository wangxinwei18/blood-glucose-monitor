import React, { useState, useEffect } from 'react';
import { TimePointConfig } from '../types';
import { Translation, Language } from '../i18n';
import { inferTimePointWithRules, translateTimePoint } from '../utils/timePointRules';

interface DataTableProps {
  labels: string[];
  values: number[];
  timePointConfig: TimePointConfig;
  t: Translation;
  language: Language;
}

// 获取当前语言的时点选项
const getTimePointOptions = (t: Translation) => [
  t.timePoints.fasting,
  t.timePoints.afterBreakfast,
  t.timePoints.beforeLunch,
  t.timePoints.afterLunch,
  t.timePoints.beforeDinner,
  t.timePoints.afterDinner,
  t.timePoints.bedtime,
  t.timePoints.night,
  t.timePoints.other,
];

const DataTable: React.FC<DataTableProps> = ({ labels, values, timePointConfig, t, language }) => {
  // 存储每行的编辑状态和自定义时点
  const [editingRows, setEditingRows] = useState<Set<number>>(new Set());
  const [customTimePoints, setCustomTimePoints] = useState<Record<number, string>>({});
  
  // 时点判断配置（从 props 接收，配置变化时清除自定义时点强制重新推断）
  useEffect(() => {
    setCustomTimePoints({});
  }, [timePointConfig]);
  
  // 当用户手动修改时点后，保存学习数据
  useEffect(() => {
    if (Object.keys(customTimePoints).length > 0) {
      // TODO: 实现智能学习逻辑
      console.log('检测到用户手动修改，可以在此处实现学习逻辑');
    }
  }, [customTimePoints]);

  // 判断血糖状态（根据语言返回对应文本）
  const getStatus = (value: number) => {
    if (value > 10) return language === 'zh' ? '⚠️ 高于目标' : '⚠️ Above target';
    if (value < 3.9) return language === 'zh' ? '⚠️ 低于目标' : '⚠️ Below target';
    return language === 'zh' ? '达标' : 'In target range';
  };

  // 使用规则引擎推断测量时点
  const getTimePoint = (label: string, idx: number, allLabels: string[]) => {
    // 如果有自定义时点，优先使用
    if (customTimePoints[idx]) {
      return customTimePoints[idx];
    }

    // 使用规则引擎进行推断（返回中文）
    const inferredPoint = inferTimePointWithRules(label, idx, allLabels, timePointConfig);
    
    // 根据当前语言转换时点文本
    return translateTimePoint(inferredPoint, language);
  };

  // 切换编辑状态
  const toggleEdit = (index: number) => {
    setEditingRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  // 修改时点
  const handleTimePointChange = (index: number, newValue: string) => {
    setCustomTimePoints(prev => ({
      ...prev,
      [index]: newValue,
    }));
    // 修改后自动关闭编辑模式
    setEditingRows(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  if (labels.length === 0) {
    return <div style={{ textAlign: 'center', padding: '20px', color: '#7f8c8d' }}>{t.table.noData}</div>;
  }

  return (
    <table className="data-table" style={{ tableLayout: 'fixed' }}>
      <thead>
        <tr>
          <th style={{ width: '50px' }}>#</th>
          <th style={{ width: '170px' }}>{t.table.dateTime}</th>
          <th style={{ width: '160px' }}>{t.table.timePoint}</th>
          <th style={{ width: '140px' }}>{t.table.glucoseValue} (mmol/L)</th>
          <th style={{ width: '120px' }}>{t.statistics.inRange}</th>
        </tr>
      </thead>
      <tbody>
        {values.map((value, index) => {
          const isHigh = value > 10;
          const currentTimePoint = getTimePoint(labels[index], index, labels);
          const isEditing = editingRows.has(index);

          return (
            <tr key={index} className={isHigh ? 'high-bg' : ''}>
              <td>{index + 1}</td>
              <td>{labels[index]}</td>
              <td>
                {isEditing ? (
                  <select
                    value={currentTimePoint}
                    onChange={(e) => handleTimePointChange(index, e.target.value)}
                    onBlur={() => toggleEdit(index)}
                    autoFocus
                    aria-label={t.table.timePoint}
                    style={{
                      width: '100%',
                      maxWidth: '140px',
                      padding: '4px 6px',
                      borderRadius: '4px',
                      border: '1px solid #667eea',
                      fontSize: '12px',
                      cursor: 'pointer',
                      boxSizing: 'border-box',
                    }}
                  >
                    {getTimePointOptions(t).map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    width: '100%',
                    maxWidth: '140px',
                  }}>
                    <span style={{ 
                      flex: 1,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontSize: '13px',
                    }}>{currentTimePoint}</span>
                    <button
                      onClick={() => toggleEdit(index)}
                      title={t.buttons.edit}
                      className="edit-icon"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '14px',
                        color: '#48bb78',
                        padding: '2px 4px',
                        borderRadius: '3px',
                        transition: 'all 0.2s',
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f0fff4';
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      ✏️
                    </button>
                  </span>
                )}
              </td>
              <td><strong>{value}</strong></td>
              <td>{getStatus(value)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default DataTable;
