# GitHub 推送指南

## 准备工作

### 1. 初始化 Git 仓库（如果还没有）

```bash
cd d:\BG-project
git init
```

### 2. 添加远程仓库

```bash
# 替换为您的 GitHub 仓库地址
git remote add origin https://github.com/your-username/blood-glucose-monitor.git
```

### 3. 配置 Git 用户信息

```bash
git config user.name "Your Name"
git config user.email "your-email@example.com"
```

## 首次推送

### 方法一：完整推送（推荐）

```bash
# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Blood Glucose Monitor v2.0.0"

# 推送到 GitHub
git push -u origin main
```

### 方法二：分步推送

```bash
# 1. 先推送核心代码
git add src/ electron/ package.json README.md .gitignore tsconfig.json vite.config.ts
git commit -m "Add core application code"

# 2. 推送构建资源
git add buildResources/ public/
git commit -m "Add build resources and static assets"

# 3. 推送到 GitHub
git push -u origin main
```

## 后续更新

```bash
# 查看修改的文件
git status

# 添加修改的文件
git add .

# 提交
git commit -m "描述你的修改内容"

# 推送
git push
```

## 注意事项

### ✅ 已包含在版本控制中
- ✅ 源代码（src/）
- ✅ Electron 主进程代码（electron/）
- ✅ 配置文件（package.json, tsconfig.json, vite.config.ts）
- ✅ 构建资源（buildResources/, public/）
- ✅ README.md
- ✅ .gitignore

### ❌ 已被 .gitignore 排除
- ❌ node_modules/（依赖包，可通过 npm install 重新安装）
- ❌ dist/（构建输出，可重新生成）
- ❌ release/（安装包，可重新构建）
-  *.exe, *.msix（二进制文件）
- ❌ *.log（日志文件）
- ❌ .vscode/, .idea/（IDE 配置）
- ❌ 测试数据文件（*.txt, *.csv）

## 常见问题

### Q1: 推送时提示需要登录？

**A**: 使用 Personal Access Token (PAT) 而不是密码：
1. 访问 https://github.com/settings/tokens
2. 生成新的 token（勾选 repo 权限）
3. 复制 token
4. 推送时使用 token 作为密码

### Q2: 推送大文件失败？

**A**: 检查是否误将大文件加入版本控制：
```bash
# 查看大文件
git ls-files | xargs du -h | sort -rh | head -10

# 从 git 中移除（但保留本地文件）
git rm --cached <file-path>
```

### Q3: 如何查看已提交的文件？

```bash
# 查看提交历史
git log --oneline

# 查看某次提交的详细内容
git show <commit-hash>

# 查看当前暂存的文件
git diff --cached --name-only
```

## 最佳实践

1. **频繁小提交**：每次完成一个小功能就提交
2. **清晰的提交信息**：使用有意义的提交消息
   - ✅ `feat: Add month filter functionality`
   - ✅ `fix: Correct date parsing regex`
   - ✅ `docs: Update README with installation guide`
3. **定期推送**：避免本地积累太多未推送的修改
4. **使用分支**：新功能在独立分支开发，完成后合并到 main

## 验证推送成功

```bash
# 查看远程仓库状态
git remote -v

# 拉取最新代码验证
git pull origin main
```

---

**提示**：推送前请确保 `.gitignore` 文件已正确配置，避免将敏感信息或大文件上传到 GitHub。
