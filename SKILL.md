---
name: neon-slides-pro
description: |
  专业的 HTML 幻灯片生成与导出工具。当用户需要：
  - 生成乔布斯风格的 HTML 幻灯片/演示文稿
  - 创建产品发布会风格的 PPT
  - 制作技术分享、课程课件的演示文稿
  - 将 HTML 幻灯片导出为高清 PDF
  - 需要可在线预览的幻灯片格式
  时使用此 skill。
  
  触发关键词：生成幻灯片、做PPT、制作演示文稿、HTML转PDF、导出PDF、
  乔布斯风格幻灯片、Neon Slides、技术分享PPT、课程课件、产品发布会PPT
compatibility: |
  需要 Node.js 和 Playwright 用于 PDF 导出功能。
  首次使用时会自动检查并提示安装依赖。
---

# Neon Slides Pro

专业的 HTML 幻灯片生成与高清 PDF 导出工具。

## 功能概述

本 skill 提供一站式幻灯片解决方案：
1. **生成 HTML 幻灯片** - 基于 Neon Slides 模板，乔布斯风格深色科技风
2. **在线预览** - 直接在浏览器中查看、翻页、跳转
3. **导出高清 PDF** - 支持 1x/2x/3x 分辨率，适合打印和投影

## 何时使用

**生成幻灯片场景：**
- 技术分享、课程课件
- 产品发布会、路演演示
- 工作总结、项目汇报
- 任何需要高颜值演示文稿的场合

**导出 PDF 场景：**
- 需要将 HTML 幻灯片转为 PDF 分享
- 需要打印纸质版
- 需要高清版本用于投影

## 使用步骤

### 1. 生成 HTML 幻灯片

用户提供大纲或内容，按照以下结构生成 HTML：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>[标题]</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;900&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  /* 完整 CSS 样式（见模板） */
</style>
</head>
<body>
<div class="deck">
  <!-- 幻灯片内容 -->
</div>
<!-- 导航 -->
</body>
</html>
```

### 2. 导出 PDF（可选）

如果用户需要 PDF 版本，使用 scripts/export-pdf.js 脚本：

```bash
node scripts/export-pdf.js [html文件路径] [选项]
```

**选项：**
- `--scale, -s`: 清晰度倍数 (1/2/3，默认 2)
- `--output, -o`: 输出 PDF 路径
- `--padding`: 页面边距 (默认 80px)
- `--no-nav`: 隐藏导航栏

**示例：**
```bash
# 导出 2x 高清 PDF
node scripts/export-pdf.js presentation.html

# 导出 3x 超清 PDF
node scripts/export-pdf.js presentation.html --scale 3

# 导出标准清晰度
node scripts/export-pdf.js presentation.html --scale 1 -o output.pdf
```

## 硬性规则

1. **CSS 样式不可精简** - 必须完整保留 template.html 中的样式
2. **只修改 slide 内容** - 不要修改 `<style>` 和 `<script>`
3. **导出前检查依赖** - 确保 Node.js 和 Playwright 已安装
4. **高清导出需要时间** - 2x 导出约需 2-3 分钟，3x 需要更久

## 视觉规范

**配色方案（固定）：**
```css
--bg: #0A0A0A        /* 深色背景 */
--orange: #F97316    /* 橙色强调 */
--blue: #3B82F6      /* 蓝色辅助 */
--text: #EDEDED      /* 主文字 */
--muted: #8A8A8A     /* 次要文字 */
```

**字体：**
- 中文：Noto Sans SC (400/500/700/900)
- 英文：Space Grotesk (400/500/700)

**组件库：**
- `.cover` - 封面页（首页必用）
- `.hero` - 章节过渡页
- `.steps` - 流程步骤
- `.compare` - 对比卡片
- `.layers` - 三栏卡片
- `.split` - 半屏图文
- `.list-grid` - 清单网格

## 导出 PDF 详细说明

### 依赖安装（自动）

✅ **本 skill 支持自动依赖管理！**

首次运行导出脚本时，会自动检测并安装所需的依赖（Playwright + Chromium），无需手动操作。

如需手动预安装依赖：
```bash
cd scripts/
npm install
npx playwright install chromium
```

### 清晰度选择

| 倍数 | 分辨率 | 适用场景 | 文件大小 |
|------|--------|----------|----------|
| 1x | 1920×1080 | 快速预览、邮件分享 | ~1.3MB |
| 2x | 3840×2160 | 高清投影、打印 | ~3.5MB |
| 3x | 5760×3240 | 超清印刷、大幅海报 | ~8MB+ |

**推荐：** 日常使用选 2x，需要极致清晰选 3x，快速预览选 1x。

### 常见问题

**Q: 自动安装依赖失败怎么办？**
A: 请检查网络连接和 Node.js 版本（需要 v16+），然后手动运行：
```bash
cd scripts/ && npm install && npx playwright install chromium
```

**Q: PDF 中文字显示异常**
A: 确保网络可访问 fonts.googleapis.com，或改用系统字体

**Q: 导出时间过长**
A: 高倍数导出需要更多时间，2x 约 2-3 分钟，3x 约 5-8 分钟

## 踩坑经验

- **字体加载超时**：使用 Playwright 时拦截 Google Fonts 请求可避免超时
- **页脚导航问题**：PDF 导出时页脚会显示第一页状态，建议隐藏导航
- **图片清晰度**：HTML 中使用的图片建议使用高清原图，避免放大后模糊
- **页面边距**：默认边距 80px，需要更饱满可调到 40px，需要更宽松可调到 120px
