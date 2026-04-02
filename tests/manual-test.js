// 手动测试脚本 - 使用 node 和 Playwright
import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:3000');

    console.log('=== Vue 3 计算器测试 ===');

    // 测试1：初始状态
    const initialDisplay = await page.locator('.display').textContent();
    console.log('✓ 测试1 - 初始显示:', initialDisplay === '0' ? '通过' : '失败');

    // 测试2：输入数字
    await page.click('button:has-text("5")');
    const display2 = await page.locator('.display').textContent();
    console.log('✓ 测试2 - 输入5:', display2 === '5' ? '通过' : '失败');

    // 测试3：加法运算
    await page.click('button:has-text("+")');
    await page.click('button:has-text("3")');
    await page.click('button:has-text("=")');
    const display3 = await page.locator('.display').textContent();
    console.log('✓ 测试3 - 5+3=' + display3 + ':', display3 === '8' ? '通过' : '失败');

    // 测试4：清除功能
    await page.click('button:has-text("C")');
    const display4 = await page.locator('.display').textContent();
    console.log('✓ 测试4 - 清除:', display4 === '0' ? '通过' : '失败');

    // 测试5：减法运算
    await page.click('button:has-text("9")');
    await page.click('button:has-text("-")');
    await page.click('button:has-text("4")');
    await page.click('button:has-text("=")');
    const display5 = await page.locator('.display').textContent();
    console.log('✓ 测试5 - 9-4=' + display5 + ':', display5 === '5' ? '通过' : '失败');

    // 测试6：乘法运算
    await page.click('button:has-text("C")');
    await page.click('button:has-text("3")');
    await page.click('button:has-text("×")');
    await page.click('button:has-text("4")');
    await page.click('button:has-text("=")');
    const display6 = await page.locator('.display').textContent();
    console.log('✓ 测试6 - 3×4=' + display6 + ':', display6 === '12' ? '通过' : '失败');

    // 测试7：除法运算
    await page.click('button:has-text("C")');
    await page.click('button:has-text("8")');
    await page.click('button:has-text("÷")');
    await page.click('button:has-text("2")');
    await page.click('button:has-text("=")');
    const display7 = await page.locator('.display').textContent();
    console.log('✓ 测试7 - 8÷2=' + display7 + ':', display7 === '4' ? '通过' : '失败');

    // 测试8：小数运算
    await page.click('button:has-text("C")');
    await page.click('button:has-text("1")');
    await page.click('button:has-text(".")');
    await page.click('button:has-text("5")');
    await page.click('button:has-text("+")');
    await page.click('button:has-text("2")');
    await page.click('button:has-text(".")');
    await page.click('button:has-text("5")');
    await page.click('button:has-text("=")');
    const display8 = await page.locator('.display').textContent();
    console.log('✓ 测试8 - 1.5+2.5=' + display8 + ':', display8 === '4' ? '通过' : '失败');

    // 测试9：连续运算
    await page.click('button:has-text("C")');
    await page.click('button:has-text("1")');
    await page.click('button:has-text("0")');
    await page.click('button:has-text("+")');
    await page.click('button:has-text("5")');
    await page.click('button:has-text("-")');
    await page.click('button:has-text("3")');
    await page.click('button:has-text("=")');
    const display9 = await page.locator('.display').textContent();
    console.log('✓ 测试9 - 10+5-3=' + display9 + ':', display9 === '12' ? '通过' : '失败');

    console.log('\n=== 所有测试完成 ===');

  } catch (error) {
    console.error('测试出错:', error);
  } finally {
    await browser.close();
  }
})();
