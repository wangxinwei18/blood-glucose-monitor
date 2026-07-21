import React from 'react';
import { Statistics as StatsType } from '../types';
import { Translation } from '../i18n';

interface StatisticsProps {
  stats: StatsType;
  t: Translation;
}

const Statistics: React.FC<StatisticsProps> = ({ stats, t }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div>📊 {t.statistics.totalRecords}</div>
        <div className="stat-value">{stats.count}</div>
      </div>
      <div className="stat-card">
        <div>📈 {t.statistics.average}</div>
        <div className="stat-value">
          {stats.average.toFixed(1)}
          <span className="stat-unit">{t.statistics.unit}</span>
        </div>
      </div>
      <div className="stat-card">
        <div>🔺 {t.statistics.max}</div>
        <div className="stat-value">
          {stats.max}
          <span className="stat-unit">{t.statistics.unit}</span>
        </div>
      </div>
      <div className="stat-card">
        <div>🔻 {t.statistics.min}</div>
        <div className="stat-value">
          {stats.min}
          <span className="stat-unit">{t.statistics.unit}</span>
        </div>
      </div>
      <div className="stat-card">
        <div>⚠️ {t.statistics.highRate}</div>
        <div className="stat-value">{stats.highCount}</div>
      </div>
      {stats.lowCount > 0 && (
        <div className="stat-card">
          <div>⚠️ {t.statistics.lowRate}</div>
          <div className="stat-value">{stats.lowCount}</div>
        </div>
      )}
    </div>
  );
};

export default Statistics;
