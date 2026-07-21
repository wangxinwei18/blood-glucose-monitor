import { TimePointConfig, PresetTemplate } from '../types';
import { Language } from '../i18n';

// 中英文时点映射表
const TIME_POINT_MAP: Record<string, { zh: string; en: string }> = {
  '空腹': { zh: '空腹', en: 'Fasting' },
  '早餐后': { zh: '早餐后', en: 'After Breakfast' },
  '午餐前': { zh: '午餐前', en: 'Before Lunch' },
  '午餐后': { zh: '午餐后', en: 'After Lunch' },
  '晚餐前': { zh: '晚餐前', en: 'Before Dinner' },
  '晚餐后': { zh: '晚餐后', en: 'After Dinner' },
  '睡前': { zh: '睡前', en: 'Bedtime' },
  '夜间': { zh: '夜间', en: 'Night' },
  '其他': { zh: '其他', en: 'Other' },
  // 英文到中文的反向映射
  'Fasting': { zh: '空腹', en: 'Fasting' },
  'After Breakfast': { zh: '早餐后', en: 'After Breakfast' },
  'Before Lunch': { zh: '午餐前', en: 'Before Lunch' },
  'After Lunch': { zh: '午餐后', en: 'After Lunch' },
  'Before Dinner': { zh: '晚餐前', en: 'Before Dinner' },
  'After Dinner': { zh: '晚餐后', en: 'After Dinner' },
  'Bedtime': { zh: '睡前', en: 'Bedtime' },
  'Night': { zh: '夜间', en: 'Night' },
  'Other': { zh: '其他', en: 'Other' },
};

/**
 * 将时点文本转换为目标语言
 * @param timePoint - 原始时点文本
 * @param targetLang - 目标语言
 * @returns 转换后的时点文本
 */
export const translateTimePoint = (timePoint: string, targetLang: Language): string => {
  const mapping = TIME_POINT_MAP[timePoint];
  if (mapping) {
    return mapping[targetLang];
  }
  // 如果找不到映射，返回原文本
  return timePoint;
};

/**
 * 批量转换时点数组
 * @param timePoints - 时点数组
 * @param targetLang - 目标语言
 * @returns 转换后的时点数组
 */
export const translateTimePoints = (timePoints: string[], targetLang: Language): string[] => {
  return timePoints.map(tp => translateTimePoint(tp, targetLang));
};

// 默认配置（标准作息）
export const DEFAULT_CONFIG: TimePointConfig = {
  fasting: {
    enabled: true,
    timeStart: '06:00',
    timeEnd: '10:00',
    isFirstMeasurement: true,
  },
  afterBreakfast: {
    enabled: true,
    timeStart: '08:00',
    timeEnd: '11:00',
    minutesAfterMeal: 120,
  },
  beforeLunch: {
    enabled: true,
    timeStart: '11:30',
    timeEnd: '13:00',
  },
  afterLunch: {
    enabled: true,
    timeStart: '13:00',
    timeEnd: '15:00',
    minutesAfterMeal: 120,
  },
  beforeDinner: {
    enabled: true,
    timeStart: '17:30',
    timeEnd: '19:00',
  },
  afterDinner: {
    enabled: true,
    timeStart: '19:00',
    timeEnd: '21:00',
    minutesAfterMeal: 120,
  },
  bedtime: {
    enabled: true,
    timeStart: '21:00',
    timeEnd: '23:00',
  },
  night: {
    enabled: true,
    timeStart: '23:00',
    timeEnd: '06:00',
  },
  other: {
    enabled: false,
  },
};

// 预设模板
export const PRESET_TEMPLATES: PresetTemplate[] = [
  {
    id: 'standard',
    name: '标准作息（推荐）',
    description: '适合大多数人的作息规律（6-7点起床，22-23点睡觉）',
    config: {
      ...DEFAULT_CONFIG,
    },
  },
  {
    id: 'early',
    name: '早起型',
    description: '适合早起人群（5-6点起床，21-22点睡觉）',
    config: {
      fasting: {
        enabled: true,
        timeStart: '05:00',
        timeEnd: '09:00',
        isFirstMeasurement: true,
      },
      afterBreakfast: {
        enabled: true,
        timeStart: '07:00',
        timeEnd: '10:00',
        minutesAfterMeal: 120,
      },
      beforeLunch: {
        enabled: true,
        timeStart: '11:00',
        timeEnd: '12:30',
      },
      afterLunch: {
        enabled: true,
        timeStart: '12:30',
        timeEnd: '14:30',
        minutesAfterMeal: 120,
      },
      beforeDinner: {
        enabled: true,
        timeStart: '17:00',
        timeEnd: '18:30',
      },
      afterDinner: {
        enabled: true,
        timeStart: '18:30',
        timeEnd: '20:30',
        minutesAfterMeal: 120,
      },
      bedtime: {
        enabled: true,
        timeStart: '20:30',
        timeEnd: '22:00',
      },
      night: {
        enabled: true,
        timeStart: '22:00',
        timeEnd: '05:00',
      },
      other: {
        enabled: false,
      },
    },
  },
  {
    id: 'late',
    name: '晚睡型',
    description: '适合晚睡晚起人群（8-9点起床，24点后睡觉）',
    config: {
      fasting: {
        enabled: true,
        timeStart: '08:00',
        timeEnd: '12:00',
        isFirstMeasurement: true,
      },
      afterBreakfast: {
        enabled: true,
        timeStart: '10:00',
        timeEnd: '13:00',
        minutesAfterMeal: 120,
      },
      beforeLunch: {
        enabled: true,
        timeStart: '13:00',
        timeEnd: '14:30',
      },
      afterLunch: {
        enabled: true,
        timeStart: '14:30',
        timeEnd: '16:30',
        minutesAfterMeal: 120,
      },
      beforeDinner: {
        enabled: true,
        timeStart: '18:30',
        timeEnd: '20:00',
      },
      afterDinner: {
        enabled: true,
        timeStart: '20:00',
        timeEnd: '22:00',
        minutesAfterMeal: 120,
      },
      bedtime: {
        enabled: true,
        timeStart: '23:00',
        timeEnd: '01:00',
      },
      night: {
        enabled: true,
        timeStart: '01:00',
        timeEnd: '08:00',
      },
      other: {
        enabled: false,
      },
    },
  },
  {
    id: 'custom',
    name: '自定义',
    description: '完全自定义所有规则',
    config: DEFAULT_CONFIG,
  },
];

// LocalStorage 键名
export const STORAGE_KEY = 'blood-glucose-timepoint-config';

/**
 * 从 localStorage 加载配置
 */
export const loadConfig = (): TimePointConfig | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load time point config:', e);
  }
  return null;
};

/**
 * 保存配置到 localStorage
 */
export const saveConfig = (config: TimePointConfig): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save time point config:', e);
  }
};

/**
 * 重置为默认配置
 */
export const resetConfig = (): void => {
  saveConfig(DEFAULT_CONFIG);
};

/**
 * 根据时间判断是否在范围内
 */
export const isTimeInRange = (
  time: string,
  start: string,
  end: string
): boolean => {
  const timeMinutes = timeToMinutes(time);
  const startMinutes = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);

  // 处理跨天情况（如 23:00 - 06:00）
  if (startMinutes > endMinutes) {
    return timeMinutes >= startMinutes || timeMinutes <= endMinutes;
  }

  return timeMinutes >= startMinutes && timeMinutes <= endMinutes;
};

/**
 * 将 "HH:mm" 转换为分钟数
 */
const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

/**
 * 提取时间字符串中的小时和分钟
 */
export const extractTime = (dateTime: string): string | null => {
  const match = dateTime.match(/(\d{1,2}):(\d{2})/);
  if (match) {
    const hour = match[1].padStart(2, '0');
    const minute = match[2];
    return `${hour}:${minute}`;
  }
  return null;
};

/**
 * 提取日期部分
 */
export const extractDate = (dateTime: string): string | null => {
  const parts = dateTime.split(' ');
  return parts[0] || null;
};

/**
 * 使用规则引擎推断测量时点（核心函数）
 */
export const inferTimePointWithRules = (
  label: string,
  idx: number,
  allLabels: string[],
  config: TimePointConfig
): string => {
  const timeStr = extractTime(label);
  const dateStr = extractDate(label);
  
  if (!timeStr || !dateStr) {
    return '其他';
  }
  
  // 判断是否是当天第一次测量
  const isFirstOfDay = checkIsFirstMeasurement(idx, dateStr, allLabels);
  
  // 按优先级依次检查规则
  // 1. 空腹（需要是第一次测量且在时间范围内）
  if (config.fasting.enabled && isFirstOfDay) {
    if (config.fasting.timeStart && config.fasting.timeEnd) {
      if (isTimeInRange(timeStr, config.fasting.timeStart, config.fasting.timeEnd)) {
        return '空腹';
      }
    }
  }
  
  // 2. 睡前
  if (config.bedtime.enabled) {
    if (config.bedtime.timeStart && config.bedtime.timeEnd) {
      if (isTimeInRange(timeStr, config.bedtime.timeStart, config.bedtime.timeEnd)) {
        return '睡前';
      }
    }
  }
  
  // 3. 夜间
  if (config.night.enabled) {
    if (config.night.timeStart && config.night.timeEnd) {
      if (isTimeInRange(timeStr, config.night.timeStart, config.night.timeEnd)) {
        return '夜间';
      }
    }
  }
  
  // 4. 午餐前
  if (config.beforeLunch.enabled) {
    if (config.beforeLunch.timeStart && config.beforeLunch.timeEnd) {
      if (isTimeInRange(timeStr, config.beforeLunch.timeStart, config.beforeLunch.timeEnd)) {
        return '午餐前';
      }
    }
  }
  
  // 5. 晚餐前
  if (config.beforeDinner.enabled) {
    if (config.beforeDinner.timeStart && config.beforeDinner.timeEnd) {
      if (isTimeInRange(timeStr, config.beforeDinner.timeStart, config.beforeDinner.timeEnd)) {
        return '晚餐前';
      }
    }
  }
  
  // 6. 早餐后（需要考虑餐后时间）
  if (config.afterBreakfast.enabled) {
    if (config.afterBreakfast.timeStart && config.afterBreakfast.timeEnd) {
      if (isTimeInRange(timeStr, config.afterBreakfast.timeStart, config.afterBreakfast.timeEnd)) {
        return '早餐后';
      }
    }
  }
  
  // 7. 午餐后
  if (config.afterLunch.enabled) {
    if (config.afterLunch.timeStart && config.afterLunch.timeEnd) {
      if (isTimeInRange(timeStr, config.afterLunch.timeStart, config.afterLunch.timeEnd)) {
        return '午餐后';
      }
    }
  }
  
  // 8. 晚餐后
  if (config.afterDinner.enabled) {
    if (config.afterDinner.timeStart && config.afterDinner.timeEnd) {
      if (isTimeInRange(timeStr, config.afterDinner.timeStart, config.afterDinner.timeEnd)) {
        return '晚餐后';
      }
    }
  }
  
  // 9. 其他
  return '其他';
};

/**
 * 检查是否是当天的第一次测量
 */
const checkIsFirstMeasurement = (
  currentIndex: number,
  currentDate: string,
  allLabels: string[]
): boolean => {
  for (let i = 0; i < currentIndex; i++) {
    const prevDate = extractDate(allLabels[i]);
    if (prevDate === currentDate) {
      return false; // 前面已经有同一天的测量了
    }
  }
  return true;
};
