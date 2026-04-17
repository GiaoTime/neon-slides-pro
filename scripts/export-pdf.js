#!/usr/bin/env node
/**
 * Neon Slides Pro - HTML 幻灯片导出为 PDF
 * 支持 1x/2x/3x 高清分辨率
 * 
 * 用法:
 *   node export-pdf.js <html-file> [选项]
 * 
 * 选项:
 *   --scale, -s     清晰度倍数 (1/2/3, 默认 2)
 *   --output, -o    输出 PDF 路径
 *   --padding       页面边距 (默认 80px)
 *   --no-nav        隐藏导航栏
 *   --install       仅安装依赖
 *   --help, -h      显示帮助
 * 
 * 示例:
 *   node export-pdf.js slides.html
 *   node export-pdf.js slides.html --scale 3 -o output.pdf
 *   node export-pdf.js slides.html --scale 1 --no-nav
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 检查并自动安装依赖
async function checkAndInstallDeps() {
  const scriptDir = __dirname;
  const nodeModulesPath = path.join(scriptDir, 'node_modules');
  const playwrightPkgPath = path.join(nodeModulesPath, 'playwright');
  
  // 检查 Playwright 是否已安装
  let playwrightInstalled = false;
  try {
    require.resolve('playwright');
    playwrightInstalled = true;
  } catch (e) {
    playwrightInstalled = fs.existsSync(playwrightPkgPath);
  }
  
  if (!playwrightInstalled) {
    console.log('📦 首次使用，正在安装依赖...');
    console.log('   这可能需要 1-2 分钟，请耐心等待...\n');
    
    try {
      // 在脚本目录安装 playwright
      execSync('npm install playwright --save', {
        cwd: scriptDir,
        stdio: 'inherit'
      });
      
      console.log('\n✅ 依赖安装完成！');
      console.log('🌐 正在下载 Chromium 浏览器...');
      
      // 安装 Chromium
      execSync('npx playwright install chromium', {
        cwd: scriptDir,
        stdio: 'inherit'
      });
      
      console.log('\n✅ Chromium 安装完成！\n');
      return true;
    } catch (error) {
      console.error('\n❌ 依赖安装失败:', error.message);
      console.log('\n请手动安装：');
      console.log('  cd ' + scriptDir);
      console.log('  npm install playwright');
      console.log('  npx playwright install chromium');
      return false;
    }
  }
  
  return true;
}

// 解析命令行参数
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    scale: 2,
    padding: 80,
    hideNav: false,
    output: null,
    help: false,
    install: false
  };
  
  let htmlFile = null;
  
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg === '--install') {
      options.install = true;
    } else if (arg === '--scale' || arg === '-s') {
      options.scale = parseInt(args[++i]) || 2;
    } else if (arg === '--output' || arg === '-o') {
      options.output = args[++i];
    } else if (arg === '--padding') {
      options.padding = parseInt(args[++i]) || 80;
    } else if (arg === '--no-nav') {
      options.hideNav = true;
    } else if (!arg.startsWith('--') && !htmlFile) {
      htmlFile = arg;
    }
  }
  
  return { htmlFile, options };
}

// 显示帮助
function showHelp() {
  console.log(`
${'='.repeat(60)}
  🎨 Neon Slides Pro - HTML 幻灯片转 PDF
${'='.repeat(60)}

用法:
  node export-pdf.js <html-file> [选项]

参数:
  html-file       HTML 幻灯片文件路径

选项:
  --scale, -s     清晰度倍数 (1/2/3, 默认: 2)
  --output, -o    输出 PDF 路径 (默认: 自动命名)
  --padding       页面边距像素 (默认: 80)
  --no-nav        隐藏底部导航栏
  --install       仅安装依赖，不导出
  --help, -h      显示此帮助

示例:
  node export-pdf.js slides.html
  node export-pdf.js slides.html --scale 3
  node export-pdf.js slides.html --scale 1 --no-nav -o output.pdf

清晰度说明:
  --scale 1  → 标准 (1920×1080)
  --scale 2  → 高清 (3840×2160) ⭐推荐
  --scale 3  → 超清 (5760×3240)
`);
}

// 主函数
async function main() {
  const { htmlFile, options } = parseArgs();
  
  if (options.help) {
    showHelp();
    process.exit(0);
  }
  
  // 仅安装依赖模式
  if (options.install) {
    const success = await checkAndInstallDeps();
    process.exit(success ? 0 : 1);
  }
  
  if (!htmlFile) {
    console.error('❌ 错误: 请指定 HTML 文件路径');
    console.log('\n用法: node export-pdf.js <html-file> [选项]');
    console.log('帮助: node export-pdf.js --help\n');
    process.exit(1);
  }
  
  const inputPath = path.resolve(htmlFile);
  
  if (!fs.existsSync(inputPath)) {
    console.error(`❌ 错误: 文件不存在: ${htmlFile}`);
    process.exit(1);
  }
  
  // 检查并安装依赖
  const depsReady = await checkAndInstallDeps();
  if (!depsReady) {
    process.exit(1);
  }
  
  // 延迟加载 playwright（确保安装后再加载）
  const { chromium } = require('playwright');
  
  // 生成输出文件名
  const inputDir = path.dirname(inputPath);
  const inputName = path.basename(inputPath, '.html');
  const scaleLabel = options.scale === 1 ? '' : `-${['', '', '2x', '3x'][options.scale]}`;
  const outputPath = options.output || path.join(inputDir, `${inputName}${scaleLabel}.pdf`);
  
  console.log(`\n🚀 开始导出...`);
  console.log(`   输入: ${inputPath}`);
  console.log(`   输出: ${outputPath}`);
  console.log(`   清晰度: ${options.scale}x (${1920 * options.scale}×${1080 * options.scale})\n`);
  
  const SCALE_FACTOR = options.scale;
  const BASE_WIDTH = 1920;
  const BASE_HEIGHT = 1080;
  
  let browser;
  
  try {
    browser = await chromium.launch({
      headless: true,
      args: [
        '--disable-web-security',
        '--disable-features=IsolateOrigins,site-per-process',
        '--font-render-hinting=none'
      ]
    });
    
    const context = await browser.newContext({
      viewport: {
        width: BASE_WIDTH,
        height: BASE_HEIGHT
      },
      deviceScaleFactor: SCALE_FACTOR
    });
    
    const page = await context.newPage();
    
    // 拦截字体请求避免超时
    await page.route('**/*', (route, request) => {
      const url = request.url();
      if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
        route.abort();
      } else {
        route.continue();
      }
    });
    
    // 加载 HTML
    const fileUrl = 'file://' + inputPath;
    await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2000);
    
    // 获取幻灯片数量
    const slideCount = await page.evaluate(() => {
      return document.querySelectorAll('.slide').length;
    });
    
    console.log(`📊 发现 ${slideCount} 页幻灯片`);
    console.log('📸 正在逐页截图...\n');
    
    const os = require('os');
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'neon-slides-'));
    const screenshots = [];
    
    for (let i = 0; i < slideCount; i++) {
      const slideNum = i + 1;
      process.stdout.write(`   第 ${slideNum}/${slideCount} 页... `);
      
      // 切换到当前幻灯片
      await page.evaluate((index) => {
        const slides = document.querySelectorAll('.slide');
        slides.forEach((slide, idx) => {
          if (idx === index) {
            slide.style.position = 'relative';
            slide.style.opacity = '1';
            slide.style.transform = 'none';
            slide.style.pointerEvents = 'auto';
            slide.style.display = 'flex';
          } else {
            slide.style.display = 'none';
          }
        });
      }, i);
      
      await page.waitForTimeout(300);
      
      // 应用样式优化
      await page.addStyleTag({
        content: `
          .slide {
            padding: ${options.padding}px ${options.padding * 1.5}px !important;
          }
          .slide .inner {
            max-width: 100% !important;
            width: 100% !important;
          }
          ${options.hideNav ? `
          .nav, .jumper, .dots, .counter, #counter {
            display: none !important;
          }
          ` : ''}
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        `
      });
      
      await page.waitForTimeout(200);
      
      // 截图
      const screenshotPath = path.join(tmpDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
      await page.screenshot({
        path: screenshotPath,
        fullPage: false,
        clip: {
          x: 0,
          y: 0,
          width: BASE_WIDTH * SCALE_FACTOR,
          height: BASE_HEIGHT * SCALE_FACTOR
        }
      });
      
      screenshots.push(screenshotPath);
      console.log('✓');
    }
    
    await browser.close();
    
    // 合并为 PDF
    console.log('\n📄 正在合并为 PDF...');
    
    const PDFDocument = require('pdf-lib').PDFDocument;
    const pdfDoc = await PDFDocument.create();
    
    for (const screenshotPath of screenshots) {
      const imageBytes = fs.readFileSync(screenshotPath);
      const image = await pdfDoc.embedPng(imageBytes);
      
      const page = pdfDoc.addPage([BASE_WIDTH, BASE_HEIGHT]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: BASE_WIDTH,
        height: BASE_HEIGHT
      });
    }
    
    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(outputPath, pdfBytes);
    
    // 清理临时文件
    for (const file of screenshots) {
      fs.unlinkSync(file);
    }
    fs.rmdirSync(tmpDir);
    
    const stats = fs.statSync(outputPath);
    console.log(`\n✅ 导出成功！`);
    console.log(`   文件: ${outputPath}`);
    console.log(`   大小: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   页数: ${slideCount}`);
    console.log(`   分辨率: ${1920 * SCALE_FACTOR}×${1080 * SCALE_FACTOR}\n`);
    
  } catch (error) {
    if (browser) await browser.close();
    console.error('\n❌ 导出失败:', error.message);
    
    if (error.message.includes('pdf-lib')) {
      console.log('\n正在安装 pdf-lib...');
      try {
        execSync('npm install pdf-lib', { cwd: __dirname, stdio: 'inherit' });
        console.log('✅ pdf-lib 安装完成，请重新运行命令');
      } catch (installError) {
        console.error('❌ pdf-lib 安装失败:', installError.message);
      }
    }
    
    process.exit(1);
  }
}

main();
