// 血糖数据记录
export interface GlucoseRecord {
  dateTime: string;      // 日期时间，如 "2024/01/15 08:30"
  glucoseValue: number;  // 血糖值 (mmol/L)
  timePoint?: string;    // 测量时点（空腹、早餐后等）
}

// 解析后的数据
export interface ParsedData {
  labels: string[];      // 日期时间数组
  values: number[];      // 血糖值数组
}

// 统计数据
export interface Statistics {
  count: number;         // 测量次数
  average: number;       // 平均值
  max: number;           // 最大值
  min: number;           // 最小值
  highCount: number;     // 高血糖次数 (>10.0)
  lowCount: number;      // 低血糖次数 (<3.9)
}

// 月份选项
export interface MonthOption {
  value: string;         // 月份值，如 "2024-01" 或 "all"
  label: string;         // 显示文本，如 "2024年1月" 或 "全部数据"
}

// 筛选模式
export type FilterMode = 'month' | 'range';

// 选中的月份范围（支持多选）
export type SelectedMonths = string[];  // 例如: ['2024-01', '2024-02'] 或 ['all']

// 时点判断规则配置
export interface TimePointRule {
  enabled: boolean;              // 是否启用
  timeStart?: string;            // 开始时间 "HH:mm"
  timeEnd?: string;              // 结束时间 "HH:mm"
  isFirstMeasurement?: boolean;  // 是否必须是当天第一次测量
  minutesAfterMeal?: number;     // 餐后分钟数（用于餐后时点）
}

// 完整的时点配置
export interface TimePointConfig {
  fasting: TimePointRule;        // 空腹
  afterBreakfast: TimePointRule; // 早餐后
  beforeLunch: TimePointRule;    // 午餐前
  afterLunch: TimePointRule;     // 午餐后
  beforeDinner: TimePointRule;   // 晚餐前
  afterDinner: TimePointRule;    // 晚餐后
  bedtime: TimePointRule;        // 睡前
  night: TimePointRule;          // 夜间
  other: TimePointRule;          // 其他
}

// 预设模板
export interface PresetTemplate {
  id: string;
  name: string;
  description: string;
  config: TimePointConfig;
}
