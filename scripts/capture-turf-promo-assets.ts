import { chromium, type Page } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://localhost:3000";
const OUT_DIR = path.resolve(process.cwd(), "public/captures");

async function waitForPageReady(page: Page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1400);
}

async function assertNoErrorPage(page: Page, name: string) {
  const title = await page.title();
  const bodyText = await page.locator("body").innerText().catch(() => "");
  if (
    title.includes("404") ||
    bodyText.includes("This page could not be found") ||
    bodyText.includes("Application error")
  ) {
    throw new Error(`Error page detected on ${name}: ${title}`);
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const save = async (fileName: string) => {
    await assertNoErrorPage(page, fileName);
    const outPath = path.join(OUT_DIR, fileName);
    await page.screenshot({ path: outPath, fullPage: false });
    const stat = fs.statSync(outPath);
    console.log(`Captured ${fileName} (${Math.round(stat.size / 1024)} KB)`);
  };

  // 1. home-bn.png
  console.log("1. Navigating to /bn...");
  await page.goto(`${BASE_URL}/bn`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  await save("home-bn.png");

  // 6. ai-support-chat.png (open SupportChatWidget on /bn)
  console.log("2. Opening SupportChatWidget on /bn...");
  const chatBtn = page.locator("button[aria-expanded]").last();
  await chatBtn.waitFor({ state: "visible", timeout: 10000 });
  await chatBtn.click();
  await page.waitForTimeout(400);
  const chatInput = page.locator("section input[type='text']").last();
  if (await chatInput.isVisible().catch(() => false)) {
    await chatInput.fill("আজ রাত ৮টায় কোন পিচ ফাঁকা আছে? আর কত টাকা?");
    await chatInput.press("Enter");
    // Wait for AI or fallback reply
    await page.waitForTimeout(4500);
  }
  await save("ai-support-chat.png");
  // Trigger handover to staff so /dashboard/support shows a live handover thread
  const talkToStaffBtn = page.locator("section button:has-text('Staff'), section button:has-text('স্টাফ')").first();
  if (await talkToStaffBtn.isVisible().catch(() => false)) {
    await talkToStaffBtn.click().catch(() => {});
    await page.waitForTimeout(1000);
  }
  // Close chat widget
  await chatBtn.click().catch(() => {});

  // 2. book-slots.png
  console.log("3. Navigating to /book...");
  await page.goto(`${BASE_URL}/book`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  // Select an available evening/open slot if present
  const openSlot = page.locator("button[aria-pressed='false']:not([disabled])").last();
  if (await openSlot.isVisible().catch(() => false)) {
    await openSlot.click().catch(() => {});
    await page.waitForTimeout(350);
  }
  await save("book-slots.png");

  // 3. book-bn.png
  console.log("4. Navigating to /bn/book...");
  await page.goto(`${BASE_URL}/bn/book`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  const bnSlot = page.locator("button[aria-pressed='false']:not([disabled])").last();
  if (await bnSlot.isVisible().catch(() => false)) {
    await bnSlot.click().catch(() => {});
    await page.waitForTimeout(350);
  }
  await save("book-bn.png");

  // 4. Create a booking on /book to reach /pay/manual
  console.log("5. Creating booking to capture /pay/manual...");
  await page.goto(`${BASE_URL}/book`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);

  // Pick an unselected open slot (wait for slots to render first)
  const slotButtons = page.locator("button[aria-pressed='false']:not([disabled])");
  await slotButtons.first().waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
  const slotCount = await slotButtons.count();
  if (slotCount > 0) {
    await slotButtons.nth(Math.min(1, slotCount - 1)).click();
    await page.waitForTimeout(500);
  }

  // Fill player details inside #sheet
  const phoneInput = page.locator("#sheet input[inputmode='tel']").first();
  await phoneInput.waitFor({ state: "visible", timeout: 8000 });
  await phoneInput.fill("01711223344");
  const nameInput = page.locator("#sheet input[autocomplete='name']").first();
  if (await nameInput.isVisible().catch(() => false)) {
    await nameInput.fill("Tariqul Islam");
  }

  const submitBookBtn = page.locator("#sheet button.bg-brand").last();
  await submitBookBtn.click();
  await page.waitForURL(/\/pay\/manual/, { timeout: 12000 }).catch(() => {});
  await waitForPageReady(page);

  const manualPayUrl = page.url();
  console.log("   Manual pay URL:", manualPayUrl);

  // Fill TrxID & sender for a realistic screenshot of manual-pay.png
  const uniqueTrx = `8N7A${Date.now().toString(36).slice(-6).toUpperCase()}`;
  const trxInput = page.locator("input[placeholder='8N7A6D5EF4'], input[autocapitalize='characters']").first();
  const senderInput = page.locator("input[inputmode='tel']").first();
  if (await trxInput.isVisible().catch(() => false)) {
    await trxInput.fill(uniqueTrx);
  }
  if (await senderInput.isVisible().catch(() => false)) {
    await senderInput.fill("01711223344");
  }
  await page.waitForTimeout(300);
  await save("manual-pay.png");

  // Submit payment so it appears in /dashboard/payments queue!
  const submitPayBtn = page.locator("ol button.bg-brand").first();
  if (await submitPayBtn.isVisible().catch(() => false)) {
    await submitPayBtn.scrollIntoViewIfNeeded();
    await submitPayBtn.click();
    await page.waitForTimeout(2500);
  }

  // 7. Sign in to /dashboard
  console.log("6. Signing in at /dashboard...");
  await page.goto(`${BASE_URL}/dashboard`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);

  const emailField = page.locator("input[type='email']");
  if (await emailField.isVisible().catch(() => false)) {
    await emailField.fill("owner@turf.local");
    await page.locator("input[type='password']").fill("owner1234");
    await page.locator("form button:has-text('Sign in')").click();
    await page.waitForTimeout(2500);
    await waitForPageReady(page);
  }

  // Verify not stuck on login
  if (await page.locator("input[type='email']").isVisible().catch(() => false)) {
    throw new Error("Failed to sign in to /dashboard with owner@turf.local");
  }
  await save("admin-overview.png");

  // 8. admin-payments.png
  console.log("7. Navigating to /dashboard/payments...");
  await page.goto(`${BASE_URL}/dashboard/payments`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  const amountInput = page.locator("input[inputmode='numeric']").first();
  if (await amountInput.isVisible().catch(() => false)) {
    const bodyTxt = await page.locator("main").innerText().catch(() => "");
    const match = bodyTxt.match(/EXPECTED\s*৳([\d,]+)/i);
    const expectedAmt = match ? match[1].replace(/,/g, "") : "750";
    await amountInput.fill(expectedAmt);
    await page.waitForTimeout(300);
  }
  await save("admin-payments.png");

  // Confirm the submitted payment so we can capture ticket-qr.png!
  const confirmBtn = page.locator("button:has-text('Confirm payment')").first();
  if (await confirmBtn.isEnabled().catch(() => false)) {
    await confirmBtn.click();
    await page.waitForTimeout(2000);
  }

  // 9. admin-today.png
  console.log("8. Navigating to /dashboard/today...");
  await page.goto(`${BASE_URL}/dashboard/today`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  await save("admin-today.png");

  // 10. admin-support.png
  console.log("9. Navigating to /dashboard/support...");
  await page.goto(`${BASE_URL}/dashboard/support`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  await save("admin-support.png");

  // 11. admin-reports.png
  console.log("10. Navigating to /dashboard/reports...");
  await page.goto(`${BASE_URL}/dashboard/reports`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  await save("admin-reports.png");

  // 12. admin-team.png
  console.log("11. Navigating to /dashboard/team...");
  await page.goto(`${BASE_URL}/dashboard/team`, { waitUntil: "domcontentloaded" });
  await waitForPageReady(page);
  await save("admin-team.png");

  // 5. ticket-qr.png (visit confirmed booking URL)
  console.log("12. Capturing confirmed Match Ticket QR...");
  if (manualPayUrl.includes("/pay/manual")) {
    await page.goto(manualPayUrl, { waitUntil: "domcontentloaded" });
    await page.locator("svg[aria-label*='QR code']").waitFor({ state: "visible", timeout: 12000 }).catch(() => {});
    await waitForPageReady(page);
  }
  await save("ticket-qr.png");

  await browser.close();
  console.log("All 12 captures completed successfully!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
