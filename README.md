# Blood Glucose Monitor

![Build Status](https://github.com/wangxinwei18/blood-glucose-monitor/actions/workflows/build.yml/badge.svg)
![GitHub Release](https://img.shields.io/github/v/release/wangxinwei18/blood-glucose-monitor?label=release&color=blue)
![License](https://img.shields.io/badge/license-MIT-green)

血糖监测数据记录显示打印软件 - 用于管理和分析血糖仪导出的数据。

## 功能特性

- 📊 **数据导入**：支持从血糖仪导出文件（TXT/CSV格式）导入数据
- 📈 **趋势图表**：可视化展示血糖变化趋势，支持自定义时点标注
- 📋 **数据统计**：自动计算平均值、最大值、最小值等统计信息
- 🔍 **智能筛选**：支持按月份或30天区间筛选数据
- 🖨️ **报表打印**：生成专业的血糖监测报告并支持打印/PDF导出
- 🌐 **双语界面**：支持中文和英文界面切换
- 💾 **配置持久化**：用户偏好设置自动保存

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 4.5
- **图表库**：Chart.js 4.5 + react-chartjs-2
- **桌面应用**：Electron 28.3
- **打包工具**：electron-builder 24.13

## 快速开始

### 开发环境

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 启动 Electron 开发模式
npm run electron:dev
```

### 生产构建

```bash
# 构建 Web 版本
npm run build

# 构建 Windows 安装包
npm run electron:build
```

生成的安装包位于 `release/` 目录。

## 项目结构

```
blood-glucose-monitor/
├── src/                    # 源代码
│   ├── components/         # React 组件
│   ├── i18n/              # 国际化翻译
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   └── App.tsx            # 主应用组件
├── electron/              # Electron 主进程代码
├── public/                # 静态资源
├── buildResources/        # 构建资源（图标等）
└── release/               # 构建输出目录
```

## 许可证

Copyright © 2026 Blood Glucose Monitor Team

---

**技术支持**：如有问题请联系 support@bloodglucose.com
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
   parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
   },
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
