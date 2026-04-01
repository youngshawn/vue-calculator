import { test, expect } from '@playwright/test'

test.describe('Vue 3 计算器测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('计算器初始显示应为 0', async ({ page }) => {
    const display = page.locator('.display')
    await expect(display).toHaveText('0')
  })

  test('输入单个数字应显示该数字', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("5")')
    await expect(display).toHaveText('5')
  })

  test('输入多个数字应正确拼接', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("1")')
    await page.click('button:has-text("2")')
    await page.click('button:has-text("3")')
    await expect(display).toHaveText('123')
  })

  test('加法运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("2")')
    await page.click('button:has-text("+")')
    await page.click('button:has-text("3")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('5')
  })

  test('减法运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("5")')
    await page.click('button:has-text("-")')
    await page.click('button:has-text("2")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('3')
  })

  test('乘法运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("3")')
    await page.click('button:has-text("×")')
    await page.click('button:has-text("4")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('12')
  })

  test('除法运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("8")')
    await page.click('button:has-text("÷")')
    await page.click('button:has-text("2")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('4')
  })

  test('小数运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("1")')
    await page.click('button:has-text(".")')
    await page.click('button:has-text("5")')
    await page.click('button:has-text("+")')
    await page.click('button:has-text("2")')
    await page.click('button:has-text(".")')
    await page.click('button:has-text("5")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('4')
  })

  test('清除功能', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("1")')
    await page.click('button:has-text("2")')
    await page.click('button:has-text("3")')
    await page.click('button:has-text("C")')
    await expect(display).toHaveText('0')
  })

  test('连续运算', async ({ page }) => {
    const display = page.locator('.display')
    await page.click('button:has-text("1")')
    await page.click('button:has-text("0")')
    await page.click('button:has-text("+")')
    await page.click('button:has-text("5")')
    await page.click('button:has-text("-")')
    await page.click('button:has-text("3")')
    await page.click('button:has-text("=")')
    await expect(display).toHaveText('12')
  })
})
