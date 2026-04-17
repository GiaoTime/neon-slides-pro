# Neon Slides Pro

专业的 HTML 幻灯片生成与高清 PDF 导出工具。

> 乔布斯风格深色科技风演示文稿，一键生成、高清导出。

---

## 🎯 功能特点

| 功能 | 说明 |
|------|------|
| **生成 HTML 幻灯片** | 基于 Neon Slides 模板，深色科技风设计 |
| **在线预览** | 浏览器中直接查看、键盘翻页、页面跳转 |
| **导出高清 PDF** | 支持 1x/2x/3x 分辨率，适合打印和投影 |
| **自定义样式** | 可调节边距、字体大小、隐藏导航等 |

### 设计特色

- **深色背景** (#0A0A0A) 配合橙色强调色 (#F97316)
- **专业字体**：Noto Sans SC + Space Grotesk
- **丰富组件**：封面、章节页、流程图、对比卡、清单等
- **交互体验**：键盘翻页、页面跳转面板

---

## 📁 项目结构

```
neon-slides-pro/
├── README.md                    # 本文件
├── neon-slides-pro.skill        # Skill 安装包
├── SKILL.md                     # Skill 使用文档
├── scripts/
│   └── export-pdf.js            # PDF 导出脚本
├── examples/                    # 示例文件
│   ├── 如何做好一个SKILL.html   # 示例幻灯片
│   └── 如何做好一个SKILL-高清版.pdf
└── docs/
    └── print-guide.md           # 打印指南
```

---

## 🚀 使用方法

### 方法一：作为 WorkBuddy Skill 使用

1. **安装 Skill**
   ```bash
   cp neon-slides-pro.skill ~/.workbuddy/skills/
   ```

2. **生成幻灯片**
   
   对 AI 说："生成一个关于[主题]的幻灯片"
   
   AI 会自动使用 Neon Slides 模板创建 HTML 文件。

3. **导出 PDF**
   ```bash
   # 进入脚本目录
   cd ~/.workbuddy/skills/neon-slides-pro/scripts/
   
   # 导出 2x 高清 PDF（默认）
   node export-pdf.js 你的幻灯片.html
   
   # 导出 3x 超清 PDF
   node export-pdf.js 你的幻灯片.html --scale 3
   ```

### 方法二：独立使用导出脚本

```bash
# 克隆或下载本项目
cd neon-slides-pro

# 安装依赖
npm install -g playwright
npx playwright install chromium

# 导出 PDF
node scripts/export-pdf.js examples/如何做好一个SKILL.html
```

---

## 📋 导出脚本参数

```
用法: node export-pdf.js <html-file> [选项]

选项:
  --scale, -s     清晰度倍数 (1/2/3, 默认 2)
  --output, -o    输出 PDF 路径
  --padding       页面边距像素 (默认 80)
  --no-nav        隐藏导航栏
  --install       仅安装依赖
  --help, -h      显示帮助

示例:
  node export-pdf.js slides.html                    # 导出 2x 高清 PDF
  node export-pdf.js slides.html --scale 3          # 导出 3x 超清 PDF
  node export-pdf.js slides.html --scale 1 -o out.pdf   # 导出标准清晰度
  node export-pdf.js slides.html --no-nav --padding 40  # 隐藏导航，小边距
  node export-pdf.js --install                      # 仅预安装依赖
```

### 参数说明

| 参数 | 简写 | 说明 | 默认值 |
|------|------|------|--------|
| `--scale` | `-s` | 清晰度倍数 | `2` |
| `--output` | `-o` | 输出文件路径 | 自动命名 (`*-2x.pdf`) |
| `--padding` | - | 页面边距（像素） | `80` |
| `--no-nav` | - | 隐藏底部导航栏 | `false` |
| `--install` | - | 仅安装依赖 | - |

### 清晰度选择

| 倍数 | 分辨率 | 适用场景 | 文件大小 |
|------|--------|----------|----------|
| 1x | 1920×1080 | 快速预览、邮件分享 | ~1.3MB |
| 2x | 3840×2160 | 高清投影、打印 | ~3.5MB |
| 3x | 5760×3240 | 超清印刷、大幅海报 | ~8MB+ |

**推荐：** 日常使用选 `2x`，需要极致清晰选 `3x`，快速预览选 `1x`。

---

## 💾 依赖安装

### ✅ 自动安装（推荐）

**本 skill 支持自动依赖管理！** 首次运行导出脚本时，会自动检测并安装所需的依赖（Playwright + Chromium），无需手动操作。

```bash
node scripts/export-pdf.js your-slides.html
# 首次使用会自动安装依赖，请耐心等待 1-2 分钟
```

### 手动安装（可选）

如需手动预安装依赖：

```bash
cd neon-slides-pro/scripts
npm install
npx playwright install chromium
```

### 仅安装依赖

```bash
node scripts/export-pdf.js --install
```

### 必需环境

- **Node.js** 16+ 
- **网络连接** - 用于下载 Playwright 和 Chromium

**Q: PDF 中文字显示异常**

A: 确保网络可访问 `fonts.googleapis.com`，或改用系统字体。

**Q: 导出时间过长**

A: 高倍数导出需要更多时间：
- 2x 导出：约 2-3 分钟
- 3x 导出：约 5-8 分钟

---

## 🎨 自定义样式

### 修改页面边距

```bash
# 更紧凑（边距 40px）
node export-pdf.js slides.html --padding 40

# 更宽松（边距 120px）
node export-pdf.js slides.html --padding 120
```

### 隐藏导航栏

```bash
node export-pdf.js slides.html --no-nav
```

### 调整字体大小

如需自定义字体大小，可修改 `scripts/export-pdf.js` 中的样式注入部分。

---

## 📖 使用示例

### 示例 1：基础导出

```bash
node scripts/export-pdf.js examples/如何做好一个SKILL.html
```

输出：`examples/如何做好一个SKILL-2x.pdf`

### 示例 2：超清导出

```bash
node scripts/export-pdf.js examples/如何做好一个SKILL.html \
  --scale 3 \
  --no-nav \
  --output ./output/超清版.pdf
```

### 示例 3：紧凑布局

```bash
node scripts/export-pdf.js examples/如何做好一个SKILL.html \
  --scale 2 \
  --padding 40 \
  --no-nav
```

---

## 🔧 技术原理

1. **页面渲染**：使用 Playwright + Chromium 渲染 HTML
2. **高清截图**：通过 `deviceScaleFactor` 实现 2x/3x 分辨率截图
3. **PDF 合成**：将高清图片按顺序合并为 PDF
4. **样式调整**：动态注入 CSS 调整边距、字体、隐藏导航

---

## 📝 更新日志

### v1.0.0 (2026-04-17)

- ✨ 初始版本发布
- ✨ 支持 HTML 幻灯片生成
- ✨ 支持 1x/2x/3x PDF 导出
- ✨ 支持自定义边距和导航显示
- ✨ 集成 WorkBuddy Skill 系统

---

## 📄 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ by Neon Slides Pro**
