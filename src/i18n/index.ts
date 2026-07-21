// 国际化配置 - 中英文双语支持

export type Language = 'zh' | 'en';

export interface Translation {
  // 通用
  app: {
    title: string;
    subtitle: string;
    quickStart: string;
    tips: string[];
    footer: string;
  };
  
  // 文件上传
  upload: {
    placeholder: string;
    supportedFormats: string;
    pasteHint: string;
    selected: string;
    pastedData: string;
    selectButton: string;
    parsing: string;
    pleaseWait: string;
    errorTitle: string;
    checkFormat: string;
    errors: {
      fileTooLarge: string;
      unsupportedFormat: (ext: string, allowed: string) => string;
      mimeTypeMismatch: string;
      noValidData: string;
      wrongFormat: string;
      emptyOrInvalid: string;
      parseFailed: (msg: string) => string;
      clipboardEmpty: string;
      noGlucoseData: string;
      invalidDataFormat: string;
    };
  };
  
  // 按钮
  buttons: {
    timeConfig: string;
    help: string;
    about: string;
    print: string;
    exportPdf: string;
    exportImage: string;
    close: string;
    save: string;
    cancel: string;
    confirm: string;
    reset: string;
    add: string;
    delete: string;
    edit: string;
  };
  
  // 统计卡片
  statistics: {
    totalRecords: string;
    average: string;
    max: string;
    min: string;
    stdDev: string;
    coefficientOfVariation: string;
    inRange: string;
    highRate: string;
    lowRate: string;
    unit: string;
  };
  
  // 月份筛选
  monthFilter: {
    label: string;
    allMonths: string;
    apply: string;
    monthMode: string;
    rangeMode: string;
    startDate: string;
    endDate: string;
    days: string;
  };
  
  // 数据表格
  table: {
    dateTime: string;
    glucoseValue: string;
    timePoint: string;
    noData: string;
    detailRecords: string;
  };
  
  // 时点选项
  timePoints: {
    fasting: string;
    afterBreakfast: string;
    beforeLunch: string;
    afterLunch: string;
    beforeDinner: string;
    afterDinner: string;
    bedtime: string;
    night: string;
    other: string;
  };
  
  // 图表
  chart: {
    title: string;
    xAxis: string;
    yAxis: string;
    glucoseValue: string;
    highLine: string;
    lowLine: string;
    targetRange: string;
    dataYear: string;
  };
  
  // 时点配置对话框
  timePointConfig: {
    title: string;
    description: string;
    ruleList: string;
    addRule: string;
    editRule: string;
    deleteRule: string;
    startTime: string;
    endTime: string;
    timePointName: string;
    example: string;
    exampleText: string;
    mustBeFirst: string;
    minutesAfterMeal: string;
    minutes: string;
    tip: string;
    tips: {
      autoDetect: string;
      keepOriginal: string;
      manualEdit: string;
      autoSave: string;
    };
    warnings: {
      overlap: string;
      invalidTime: string;
    };
    templates: {
      standard: {
        name: string;
        description: string;
        details: {
          fasting: string;
          afterBreakfast: string;
          beforeLunch: string;
          afterLunch: string;
          beforeDinner: string;
          afterDinner: string;
          bedtime: string;
          night: string;
        };
      };
      early: {
        name: string;
        description: string;
        details: {
          fasting: string;
          afterBreakfast: string;
          beforeLunch: string;
          afterLunch: string;
          beforeDinner: string;
          afterDinner: string;
          bedtime: string;
          night: string;
        };
      };
      late: {
        name: string;
        description: string;
        details: {
          fasting: string;
          afterBreakfast: string;
          beforeLunch: string;
          afterLunch: string;
          beforeDinner: string;
          afterDinner: string;
          bedtime: string;
          night: string;
        };
      };
      custom: {
        name: string;
        description: string;
      };
    };
  };
  
  // 帮助对话框
  help: {
    title: string;
    sections: {
      quickStart: {
        title: string;
        content: string[];
      };
      dataImport: {
        title: string;
        formats: {
          rocheWithMarker: string;
          rocheWithoutMarker: string;
          simpleText: string;
          csv4Columns: string;
          csv2Columns: string;
          excel: string;
        };
        tips: string[];
      };
      features: {
        title: string;
        items: string[];
      };
      faq: {
        title: string;
        items: Array<{ q: string; a: string }>;
      };
    };
  };
  
  // 关于对话框
  about: {
    title: string;
    version: string;
    description: string;
    coreFeatures: string;
    features: string[];
    techStackTitle: string;
    techStack: string;
    author: string;
    contact: string;
    copyright: string;
    allRightsReserved: string;
    disclaimer: {
      line1: string;
      line2: string;
    };
    license: string;
  };
  
  // 打印预览
  print: {
    header: string;
    subtitle: (range: string, count: number) => string;
    allData: string;
    records: string;
    footer: string;
    generatedBy: string;
    previewTitle: string;
    previewTip: string;
  };
}

// 中文翻译
export const zhCN: Translation = {
  app: {
    title: '血糖监测数据分析系统',
    subtitle: '专业的血糖数据管理与分析工具',
    quickStart: '📌 快速上手',
    tips: [
      '• 点击「选择文件」按钮上传 Excel / CSV（需包含"日期时间""血糖值"列）',
      '• 或上传 Accu-Chek 导出的 .txt 文件（自动解析）',
      '• 选择月份 → 点击「应用」→ 图表和表格自动更新',
      '• 点击「直接打印」或「导出图表为图片」保存数据',
    ],
    footer: '⚠️ 高血糖（＞10.0 mmol/L）以淡红底色标记 | 本报告仅用于数据观察，诊疗请遵医嘱',
  },
  
  upload: {
    placeholder: '点击、拖拽或粘贴数据到这里',
    supportedFormats: '📎 支持 .xlsx / .xls / .csv / .txt 或直接粘贴文本',
    pasteHint: '💡 提示：从血糖检测数据软件复制数据后，点击此区域按 Ctrl+V 粘贴',
    selected: '已选择',
    pastedData: '📋 从剪贴板粘贴的数据',
    selectButton: '📂 选择文件',
    parsing: '正在解析文件...',
    pleaseWait: '请稍候，这可能需要几秒钟',
    errorTitle: '错误',
    checkFormat: '请检查文件格式后重试',
    errors: {
      fileTooLarge: '文件大小超过限制（最大 50MB）',
      unsupportedFormat: (ext, allowed) => `不支持的文件格式：${ext}。请上传 ${allowed} 格式的文件`,
      mimeTypeMismatch: '文件类型不匹配，请确认文件格式正确',
      noValidData: '文件中没有找到有效的数据',
      wrongFormat: '文件格式不正确，请使用 Accu-Chek 导出的标准格式',
      emptyOrInvalid: '文件内容为空或数据无效，请检查文件',
      parseFailed: (msg) => `❌ 解析失败：${msg}`,
      clipboardEmpty: '❌ 剪贴板中没有文本数据',
      noGlucoseData: '❌ 未找到有效的血糖数据，请确认格式正确',
      invalidDataFormat: '❌ 数据格式不正确，请使用支持的格式',
    },
  },
  
  buttons: {
    timeConfig: '⚙️ 设置血糖测量时间',
    help: '❓ 帮助',
    about: 'ℹ️ 关于',
    print: '🖨️ 打印报表',
    exportPdf: '📄 导出PDF',
    exportImage: '🖼️ 导出图片',
    close: '关闭',
    save: '保存',
    cancel: '取消',
    confirm: '确定',
    reset: '重置',
    add: '添加',
    delete: '删除',
    edit: '编辑',
  },
  
  statistics: {
    totalRecords: '总记录数',
    average: '平均值',
    max: '最大值',
    min: '最小值',
    stdDev: '标准差',
    coefficientOfVariation: '变异系数',
    inRange: '达标率',
    highRate: '偏高率',
    lowRate: '偏低率',
    unit: 'mmol/L',
  },
  
  monthFilter: {
    label: '选择月份：',
    allMonths: '全部月份',
    apply: '应用',
    monthMode: '📆 按月查看',
    rangeMode: '📅 按30天查看',
    startDate: '开始日期',
    endDate: '结束日期',
    days: '天',
  },
  
  table: {
    dateTime: '日期时间',
    glucoseValue: '血糖值',
    timePoint: '测量时点',
    noData: '暂无数据',
    detailRecords: '详细血糖记录',
  },
  
  timePoints: {
    fasting: '空腹',
    afterBreakfast: '早餐后',
    beforeLunch: '午餐前',
    afterLunch: '午餐后',
    beforeDinner: '晚餐前',
    afterDinner: '晚餐后',
    bedtime: '睡前',
    night: '夜间',
    other: '其他',
  },
  
  chart: {
    title: '血糖趋势图',
    xAxis: '时间',
    yAxis: '血糖值 (mmol/L)',
    glucoseValue: '血糖值',
    highLine: '高血糖线',
    lowLine: '低血糖线',
    targetRange: '目标范围',
    dataYear: '数据年份',
  },
  
  timePointConfig: {
    title: '血糖测量时点配置',
    description: '根据测量时间自动判断所属时点（如空腹、餐后等）。时间范围为00:00-23:59。',
    ruleList: '时点规则列表',
    addRule: '添加规则',
    editRule: '编辑规则',
    deleteRule: '删除规则',
    startTime: '开始时间',
    endTime: '结束时间',
    timePointName: '时点名称',
    example: '示例',
    exampleText: '例如：06:00-09:00 → 空腹，11:30-13:30 → 午餐后',
    mustBeFirst: '必须是当天第一次测量',
    minutesAfterMeal: '餐后',
    minutes: '分钟',
    tip: '提示',
    tips: {
      autoDetect: '系统会根据您设置的规则自动推断测量时点',
      keepOriginal: '如果某条数据不符合任何规则，将保持原值或标记为"其他"',
      manualEdit: '您仍可以手动修改每条数据的时点',
      autoSave: '配置会自动保存，下次打开时自动加载',
    },
    warnings: {
      overlap: '时间范围不能重叠',
      invalidTime: '开始时间必须早于结束时间',
    },
    templates: {
      standard: {
        name: '标准作息（推荐）',
        description: '适合大多数人的作息规律（6-7点起床，22-23点睡觉）',
        details: {
          fasting: '⏰ 空腹：06:00-10:00（第一次测量）',
          afterBreakfast: '🍽️ 早餐后：08:00-11:00',
          beforeLunch: '🍜 午餐前：11:30-13:00',
          afterLunch: '🍚 午餐后：13:00-15:00',
          beforeDinner: '🥗 晚餐前：17:30-19:00',
          afterDinner: '🍲 晚餐后：19:00-21:00',
          bedtime: '😴 睡前：21:00-23:00',
          night: '🌙 夜间：23:00-06:00',
        },
      },
      early: {
        name: '早起型',
        description: '适合早起人群（5-6点起床，21-22点睡觉）',
        details: {
          fasting: '⏰ 空腹：05:00-09:00（第一次测量）',
          afterBreakfast: '🍽️ 早餐后：07:00-10:00',
          beforeLunch: '🍜 午餐前：11:00-12:30',
          afterLunch: '🍚 午餐后：12:30-14:30',
          beforeDinner: '🥗 晚餐前：17:00-18:30',
          afterDinner: '🍲 晚餐后：18:30-20:30',
          bedtime: '😴 睡前：20:30-22:00',
          night: '🌙 夜间：22:00-05:00',
        },
      },
      late: {
        name: '晚睡型',
        description: '适合晚睡人群（8-9点起床，23-24点睡觉）',
        details: {
          fasting: '⏰ 空腹：08:00-12:00（第一次测量）',
          afterBreakfast: '️ 早餐后：10:00-13:00',
          beforeLunch: '🍜 午餐前：13:00-14:30',
          afterLunch: '🍚 午餐后：14:30-16:30',
          beforeDinner: '🥗 晚餐前：18:30-20:00',
          afterDinner: '🍲 晚餐后：20:00-22:00',
          bedtime: '😴 睡前：23:00-01:00',
          night: '🌙 夜间：01:00-08:00',
        },
      },
      custom: {
        name: '自定义',
        description: '完全自定义所有规则',
      },
    },
  },
  
  help: {
    title: '使用帮助',
    sections: {
      quickStart: {
        title: '快速开始',
        content: [
          '1. 从血糖仪配套软件导出数据（支持多种格式）',
          '2. 将数据文件拖拽到上传区域，或点击"选择文件"按钮',
          '3. 也可以直接复制数据文本，在上传区域按Ctrl+V粘贴',
          '4. 系统会自动识别并解析数据',
          '5. 查看统计信息、趋势图和详细数据表',
        ],
      },
      dataImport: {
        title: '支持的数据格式',
        formats: {
          rocheWithMarker: '带标记格式：星期五 2026/06/05 時間 10:06 下午 血糖 13.6 (高) mmol/L',
          rocheWithoutMarker: '无标记格式：星期五 2026/06/05 時間 07:01 下午 血糖 6.7 mmol/L',
          simpleText: '简单文本：2026-05-01 07:30 5.8',
          csv4Columns: 'CSV四列：日期,时间,血糖值(mmol/L),备注',
          csv2Columns: 'CSV两列：日期时间,血糖值',
          excel: 'Excel文件：包含"日期时间"和"血糖值"列',
        },
        tips: [
          '• 系统会智能识别文件格式，无需担心扩展名错误',
          '• 支持直接从血糖检测数据软件复制粘贴，无需保存为文件',
          '• 如果导入失败，请检查数据格式是否符合上述要求',
        ],
      },
      features: {
        title: '主要功能',
        items: [
          '✓ 多格式数据导入（Excel/CSV/TXT/粘贴）',
          '✓ 智能统计分析（平均值、标准差、变异系数等）',
          '✓ 可视化趋势图（带高低血糖线）',
          '✓ 按月筛选查看',
          '✓ 自定义测量时点配置',
          '✓ 专业打印报表',
          '✓ PDF和图片导出',
        ],
      },
      faq: {
        title: '常见问题',
        items: [
          { q: 'Q: 如何从血糖仪导出数据？', a: 'A: 使用血糖检测数据配套软件连接血糖仪，同步数据后选择“导出”功能，保存为TXT或CSV格式。也可以直接选中数据复制，然后在本软件中粘贴。' },
          { q: 'Q: 为什么我的文件无法导入？', a: 'A: 请确认文件格式符合上述要求。系统会自动识别格式，但如果数据列名不匹配可能无法解析。建议先尝试导出为标准CSV格式。' },
          { q: 'Q: 如何自定义测量时点？', a: 'A: 点击"设置血糖测量时间"按钮，可以添加、编辑或删除时点规则。系统会根据测量时间自动归类。' },
          { q: 'Q: 打印报表可以自定义吗？', a: "A: 是的，打印前可以点击'打印报表'按钮预览，系统会自动生成专业的统计报表。" },
        ],
      },
    },
  },
  
  about: {
    title: '关于本软件',
    version: '版本 1.0.0',
    description: '一款专业的血糖数据管理与分析工具，支持多种血糖仪数据格式的导入、分析和可视化。',
    coreFeatures: '核心功能',
    features: [
      '✓ CSV数据导入与智能解析',
      '✓ 实时统计分析与可视化图表',
      '✓ 智能测量时点识别',
      '✓ 专业报表打印与PDF导出',
      '✓ 多月份数据筛选与管理',
    ],
    techStackTitle: '技术架构',
    techStack: '技术栈：React + TypeScript + Vite + Electron + Chart.js',
    author: '作者：独立开发者',
    contact: '技术支持邮箱：wangxinwei18@hotmail.com',
    copyright: '© 2026 血糖监测软件',
    allRightsReserved: '保留所有权利',
    disclaimer: {
      line1: '本软件仅供个人健康管理使用，不构成医疗建议。',
      line2: '如有健康问题，请咨询专业医生。',
    },
    license: '本软件仅供个人健康管理使用，不得用于商业目的。',
  },
  
  print: {
    header: '血糖监测数据统计报表',
    subtitle: (range, count) => `${range}（共 ${count} 条记录）`,
    allData: '全部数据',
    records: '条记录',
    footer: '本报告由血糖监测软件自动生成',
    generatedBy: '生成时间',
    previewTitle: '打印预览',
    previewTip: '提示：预览效果可能与实际打印略有差异，建议先试打一份确认',
  },
};

// 英文翻译
export const enUS: Translation = {
  app: {
    title: 'Blood Glucose Monitor',
    subtitle: 'Professional Blood Glucose Data Management & Analysis Tool',
    quickStart: '📌 Quick Start',
    tips: [
      '• Click "Select File" to upload Excel/CSV (must contain "DateTime" and "Glucose" columns)',
      '• Or upload .txt files exported from Accu-Chek (auto-parsed)',
      '• Select month → Click "Apply" → Charts and tables update automatically',
      '• Click "Direct Print" or "Export Chart as Image" to save data',
    ],
    footer: '⚠️ High glucose (>10.0 mmol/L) marked with light red background | This report is for data observation only, please consult your doctor for diagnosis and treatment',
  },
  
  upload: {
    placeholder: 'Click, drag or paste data here',
    supportedFormats: '📎 Supports .xlsx / .xls / .csv / .txt or paste text directly',
    pasteHint: '💡 Tip: Copy data from glucose meter software, click here and press Ctrl+V to paste',
    selected: 'Selected',
    pastedData: '📋 Pasted from clipboard',
    selectButton: '📂 Select File',
    parsing: 'Parsing file...',
    pleaseWait: 'Please wait, this may take a few seconds',
    errorTitle: 'Error',
    checkFormat: 'Please check the file format and try again',
    errors: {
      fileTooLarge: 'File size exceeds limit (max 50MB)',
      unsupportedFormat: (ext, allowed) => `Unsupported file format: ${ext}. Please upload ${allowed} files`,
      mimeTypeMismatch: 'File type mismatch, please verify the file format',
      noValidData: 'No valid data found in file',
      wrongFormat: 'Incorrect file format, please use Accu-Chek standard export format',
      emptyOrInvalid: 'File is empty or contains invalid data, please check',
      parseFailed: (msg) => `❌ Parse failed: ${msg}`,
      clipboardEmpty: '❌ No text data in clipboard',
      noGlucoseData: '❌ No valid glucose data found, please verify the format',
      invalidDataFormat: '❌ Invalid data format, please use supported formats',
    },
  },
  
  buttons: {
    timeConfig: '⚙️ Configure Time Points',
    help: '❓ Help',
    about: 'ℹ️ About',
    print: '🖨️ Print Report',
    exportPdf: '📄 Export PDF',
    exportImage: '🖼️ Export Image',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'OK',
    reset: 'Reset',
    add: 'Add',
    delete: 'Delete',
    edit: 'Edit',
  },
  
  statistics: {
    totalRecords: 'Total Records',
    average: 'Average',
    max: 'Maximum',
    min: 'Minimum',
    stdDev: 'Std Deviation',
    coefficientOfVariation: 'CV%',
    inRange: 'In Range %',
    highRate: 'High %',
    lowRate: 'Low %',
    unit: 'mmol/L',
  },
  
  monthFilter: {
    label: 'Select Month:',
    allMonths: 'All Months',
    apply: 'Apply',
    monthMode: '📆 By Month',
    rangeMode: '📅 Last 30 Days',
    startDate: 'Start Date',
    endDate: 'End Date',
    days: 'days',
  },
  
  table: {
    dateTime: 'Date & Time',
    glucoseValue: 'Glucose Value',
    timePoint: 'Time Point',
    noData: 'No data available',
    detailRecords: 'Detailed Glucose Records',
  },
  
  timePoints: {
    fasting: 'Fasting',
    afterBreakfast: 'After Breakfast',
    beforeLunch: 'Before Lunch',
    afterLunch: 'After Lunch',
    beforeDinner: 'Before Dinner',
    afterDinner: 'After Dinner',
    bedtime: 'Bedtime',
    night: 'Night',
    other: 'Other',
  },
  
  chart: {
    title: 'Glucose Trend Chart',
    xAxis: 'Time',
    yAxis: 'Glucose (mmol/L)',
    glucoseValue: 'Glucose Value',
    highLine: 'High Threshold',
    lowLine: 'Low Threshold',
    targetRange: 'Target Range',
    dataYear: 'Data Year',
  },
  
  timePointConfig: {
    title: 'Glucose Measurement Time Points',
    description: 'Automatically categorize measurements by time (e.g., fasting, post-meal). Time range: 00:00-23:59.',
    ruleList: 'Time Point Rules',
    addRule: 'Add Rule',
    editRule: 'Edit Rule',
    deleteRule: 'Delete Rule',
    startTime: 'Start Time',
    endTime: 'End Time',
    timePointName: 'Time Point Name',
    example: 'Example',
    exampleText: 'e.g., 06:00-09:00 → Fasting, 11:30-13:30 → After Lunch',
    mustBeFirst: 'Must be first measurement of the day',
    minutesAfterMeal: 'After meal',
    minutes: 'minutes',
    tip: 'Tip',
    tips: {
      autoDetect: 'System will automatically infer time points based on your rules',
      keepOriginal: 'If data doesn\'t match any rule, it will keep original value or mark as "Other"',
      manualEdit: 'You can still manually edit each data point\'s time point',
      autoSave: 'Configuration will be saved automatically and loaded next time',
    },
    warnings: {
      overlap: 'Time ranges cannot overlap',
      invalidTime: 'Start time must be earlier than end time',
    },
    templates: {
      standard: {
        name: 'Standard Schedule (Recommended)',
        description: 'Suitable for most people (wake up 6-7 AM, sleep 10-11 PM)',
        details: {
          fasting: '⏰ Fasting: 06:00-10:00 (First measurement)',
          afterBreakfast: '🍽️ After Breakfast: 08:00-11:00',
          beforeLunch: '🍜 Before Lunch: 11:30-13:00',
          afterLunch: '🍚 After Lunch: 13:00-15:00',
          beforeDinner: '🥗 Before Dinner: 17:30-19:00',
          afterDinner: '🍲 After Dinner: 19:00-21:00',
          bedtime: '😴 Bedtime: 21:00-23:00',
          night: '🌙 Night: 23:00-06:00',
        },
      },
      early: {
        name: 'Early Riser',
        description: 'For early risers (wake up 5-6 AM, sleep 9-10 PM)',
        details: {
          fasting: '⏰ Fasting: 05:00-09:00 (First measurement)',
          afterBreakfast: '🍽️ After Breakfast: 07:00-10:00',
          beforeLunch: '🍜 Before Lunch: 11:00-12:30',
          afterLunch: '🍚 After Lunch: 12:30-14:30',
          beforeDinner: '🥗 Before Dinner: 17:00-18:30',
          afterDinner: '🍲 After Dinner: 18:30-20:30',
          bedtime: '😴 Bedtime: 20:30-22:00',
          night: '🌙 Night: 22:00-05:00',
        },
      },
      late: {
        name: 'Night Owl',
        description: 'For night owls (wake up 8-9 AM, sleep 11 PM-midnight)',
        details: {
          fasting: '⏰ Fasting: 08:00-12:00 (First measurement)',
          afterBreakfast: '🍽️ After Breakfast: 10:00-13:00',
          beforeLunch: '🍜 Before Lunch: 13:00-14:30',
          afterLunch: '🍚 After Lunch: 14:30-16:30',
          beforeDinner: '🥗 Before Dinner: 18:30-20:00',
          afterDinner: ' After Dinner: 20:00-22:00',
          bedtime: '😴 Bedtime: 23:00-01:00',
          night: '🌙 Night: 01:00-08:00',
        },
      },
      custom: {
        name: 'Custom',
        description: 'Fully customize all rules',
      },
    },
  },
  
  help: {
    title: 'Help Guide',
    sections: {
      quickStart: {
        title: 'Quick Start',
        content: [
          '1. Export data from your glucose meter software (multiple formats supported)',
          '2. Drag and drop the file to the upload area, or click "Select File"',
          '3. You can also copy data text and press Ctrl+V to paste in the upload area',
          '4. The system will automatically recognize and parse the data',
          '5. View statistics, trend charts, and detailed data tables',
        ],
      },
      dataImport: {
        title: 'Supported Data Formats',
        formats: {
          rocheWithMarker: 'Format with markers: Friday 2026/06/05 Time 10:06 PM Glucose 13.6 (High) mmol/L',
          rocheWithoutMarker: 'Format without markers: Friday 2026/06/05 Time 07:01 PM Glucose 6.7 mmol/L',
          simpleText: 'Simple text: 2026-05-01 07:30 5.8',
          csv4Columns: 'CSV 4 columns: Date,Time,Glucose(mmol/L),Notes',
          csv2Columns: 'CSV 2 columns: DateTime,Glucose',
          excel: 'Excel file: Contains "DateTime" and "Glucose" columns',
        },
        tips: [
          '• The system intelligently recognizes file formats, extension mismatches are handled',
          '• Supports direct copy-paste from glucose meter software, no need to save as file',
          '• If import fails, please verify the data format matches the requirements above',
        ],
      },
      features: {
        title: 'Key Features',
        items: [
          '✓ Multi-format data import (Excel/CSV/TXT/Paste)',
          '✓ Intelligent statistical analysis (mean, std dev, CV%, etc.)',
          '✓ Visual trend charts with high/low glucose lines',
          '✓ Monthly filtering and viewing',
          '✓ Customizable measurement time points',
          '✓ Professional printable reports',
          '✓ PDF and image export',
        ],
      },
      faq: {
        title: 'FAQ',
        items: [
          { q: 'Q: How to export data from glucose meter?', a: 'A: Use glucose meter companion software to connect the meter, sync data, then select "Export" to save as TXT or CSV. You can also copy data directly and paste it in this application.' },
          { q: 'Q: Why can\'t I import my file?', a: 'A: Please verify the file format matches the requirements above. The system auto-detects formats, but mismatched column names may cause issues. Try exporting to standard CSV format first.' },
          { q: 'Q: How to customize time points?', a: 'A: Click "Configure Time Points" button to add, edit or delete time point rules. The system will automatically categorize measurements based on time.' },
          { q: 'Q: Can I customize the print report?', a: 'A: Yes, click "Print Report" to preview before printing. The system generates professional statistical reports automatically.' },
        ],
      },
    },
  },
  
  about: {
    title: 'About This Software',
    version: 'Version 1.0.0',
    description: 'A professional blood glucose data management and analysis tool supporting multiple glucose meter data formats for import, analysis and visualization.',
    coreFeatures: 'Core Features',
    features: [
      '✓ CSV data import with intelligent parsing',
      '✓ Real-time statistical analysis and visual charts',
      '✓ Intelligent measurement time point recognition',
      '✓ Professional report printing and PDF export',
      '✓ Multi-month data filtering and management',
    ],
    techStackTitle: 'Technical Architecture',
    techStack: 'Tech Stack: React + TypeScript + Vite + Electron + Chart.js',
    author: 'Author: Independent Developer',
    contact: 'Technical Support: wangxinwei18@hotmail.com',
    copyright: '© 2026 Blood Glucose Monitor',
    allRightsReserved: 'All rights reserved',
    disclaimer: {
      line1: 'This software is for personal health management only and does not constitute medical advice.',
      line2: 'Please consult a professional doctor for health issues.',
    },
    license: 'This software is for personal health management only, not for commercial use.',
  },
  
  print: {
    header: 'Blood Glucose Statistical Report',
    subtitle: (range, count) => `${range} (${count} records)`,
    allData: 'All Data',
    records: 'records',
    footer: 'Report generated by Blood Glucose Monitor',
    generatedBy: 'Generated at',
    previewTitle: 'Print Preview',
    previewTip: 'Note: Preview may differ slightly from actual print. Try printing a test copy first.',
  },
};

// 默认语言
export const defaultLanguage: Language = 'zh';

// 语言映射
export const translations: Record<Language, Translation> = {
  zh: zhCN,
  en: enUS,
};
