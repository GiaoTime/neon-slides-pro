# HTML 幻灯片打印为 PDF 指南

## 方法：Chrome 一次性打印所有页面

### 步骤 1：打开 HTML 文件
用 Chrome 打开 `如何做好一个SKILL.html`

### 步骤 2：进入打印预览
- Windows: `Ctrl + P`
- Mac: `Cmd + P`

### 步骤 3：关键设置
1. **目标打印机** → 选择「另存为 PDF」
2. **页面** → 选择「全部」或输入页码范围（如 1-10）
3. **布局** → 选择「横向」（Landscape）
4. **边距** → 选择「无」
5. **背景图形** → ✅ 勾选「打印背景」

### 步骤 4：检查幻灯片切换逻辑
⚠️ **重要**：你的 HTML 幻灯片使用了 JavaScript 控制显示（`.slide.active`），
Chrome 打印时默认只打印当前显示的页面。

### 解决方案 A：修改 HTML 支持打印（推荐）
在 `<style>` 标签最后添加以下 CSS：

```css
@media print {
  .slide {
    position: relative !important;
    opacity: 1 !important;
    transform: none !important;
    pointer-events: auto !important;
    page-break-after: always;
    display: block !important;
  }
  .slide:last-child {
    page-break-after: auto;
  }
  .nav, .jumper { 
    display: none !important; 
  }
}
```

然后重新打印，所有 10 页都会在一个 PDF 里。

### 解决方案 B：使用 Playwright 自动化（不需要修改 HTML）
见下面的自动化脚本。
