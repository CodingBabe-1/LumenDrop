import puppeteer from "puppeteer";
import { mkdirSync } from "fs";

const APP_URL = "http://localhost:3000";
const OUT_DIR = "screenshots";

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // ─────────────────────────────────────────────
  // 1. Default / disconnected state (QR code + connect button)
  // ─────────────────────────────────────────────
  await page.goto(APP_URL, { waitUntil: "networkidle2" });
  await page.waitForSelector(".wallet-prompt");
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({
    path: `${OUT_DIR}/connected.png`,
    fullPage: true,
  });
  console.log("✅ connected.png (disconnected state with QR + connect prompt)");

  // ─────────────────────────────────────────────
  // 2. Wallet connected + balance displayed
  // ─────────────────────────────────────────────
  await page.evaluate(() => {
    // Hide the connect prompt
    const prompt = document.querySelector(".wallet-prompt");
    if (prompt) prompt.style.display = "none";

    // Inject connected wallet UI
    const donationCard = document.querySelector(".donation-card");
    if (!donationCard) return;

    // Create wallet-connected element
    const walletDiv = document.createElement("div");
    walletDiv.className = "wallet-connected";
    walletDiv.innerHTML = `
      <div class="wallet-status">
        <span class="status-dot connected"></span>
        <span>Connected</span>
      </div>
      <span class="wallet-address">GALAXY...VOKR5</span>
      <button class="btn btn-disconnect">Disconnect</button>
    `;

    // Insert after the divider
    const divider = donationCard.querySelector(".divider");
    if (divider) divider.insertAdjacentElement("afterend", walletDiv);

    // Create tipping section with balance
    const tippingSection = document.createElement("div");
    tippingSection.className = "tipping-section";
    tippingSection.innerHTML = `
      <div class="balance-display">
        <span class="balance-label">Your Balance</span>
        <span class="balance-amount">
          <span class="balance-value">1,250.00</span>
          <span class="balance-currency">XLM</span>
        </span>
      </div>
      <div class="tip-buttons">
        <h3>Quick Tip</h3>
        <div class="preset-grid">
          <button class="preset-btn">5 XLM</button>
          <button class="preset-btn selected">10 XLM</button>
          <button class="preset-btn">25 XLM</button>
          <button class="preset-btn">50 XLM</button>
          <button class="preset-btn">100 XLM</button>
        </div>
      </div>
      <div class="custom-amount">
        <h3>Custom Amount</h3>
        <div class="custom-input-row">
          <div class="input-wrapper">
            <input type="number" class="amount-input" placeholder="0.0" disabled="">
            <span class="input-suffix">XLM</span>
          </div>
          <button class="btn btn-send">Send Tip</button>
        </div>
      </div>
    `;
    walletDiv.insertAdjacentElement("afterend", tippingSection);
  });

  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({
    path: `${OUT_DIR}/balance.png`,
    fullPage: true,
  });
  console.log("✅ balance.png (connected + balance + tip buttons)");

  // ─────────────────────────────────────────────
  // 3. Successful transaction
  // ─────────────────────────────────────────────
  // Select the 10 XLM preset to show as selected
  await page.evaluate(() => {
    // Highlight the 10 XLM preset
    const btns = document.querySelectorAll(".preset-btn");
    btns.forEach((b) => b.classList.remove("selected"));
    if (btns[1]) btns[1].classList.add("selected");

    // Add confirmed transaction status
    const tippingSection = document.querySelector(".tipping-section");
    if (!tippingSection) return;

    const txStatus = document.createElement("div");
    txStatus.className = "tx-status status-confirmed";
    txStatus.innerHTML = `
      <div class="tx-status-header">
        <span class="tx-status-icon">✅</span>
        <span class="tx-status-label">Tip sent! 10 XLM</span>
        <button class="btn-dismiss">✕</button>
      </div>
      <div class="tx-details">
        <p class="tx-hash">
          Tx: 
          <a href="https://stellar.expert/explorer/testnet/tx/abc123def4567890abcdef1234567890abcdef1234567890abcdef1234567890" 
             target="_blank" rel="noopener noreferrer" class="explorer-link">
            abc123def456...567890
            <span class="external-icon"> ↗</span>
          </a>
        </p>
        <p class="tx-thank-you">
          🎉 Thank you for your support! This tip helps this creator keep doing what they love.
        </p>
      </div>
    `;
    tippingSection.appendChild(txStatus);
  });

  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({
    path: `${OUT_DIR}/transaction-success.png`,
    fullPage: true,
  });
  console.log("✅ transaction-success.png (successful transaction)");

  // ─────────────────────────────────────────────
  // 4. Transaction result (same as success but focused on result)
  // ─────────────────────────────────────────────
  // Scroll the transaction status into view
  await page.evaluate(() => {
    const txStatus = document.querySelector(".tx-status.status-confirmed");
    if (txStatus) txStatus.scrollIntoView({ block: "center" });
  });

  await new Promise((r) => setTimeout(r, 300));
  // Take a viewport screenshot focused on the result
  await page.screenshot({
    path: `${OUT_DIR}/transaction-result.png`,
    fullPage: true,
  });
  console.log("✅ transaction-result.png (transaction result focused)");

  await browser.close();
  console.log("\n🎉 All screenshots captured in ./screenshots/");
}

main().catch((err) => {
  console.error("Screenshot script failed:", err);
  process.exit(1);
});
