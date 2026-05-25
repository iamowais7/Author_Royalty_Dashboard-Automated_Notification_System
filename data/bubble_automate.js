// BookLeaf Bubble Automation Script
// Run: node data/bubble_automate.js

const puppeteer = require('puppeteer-core');

const BROWSER_PATHS = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

const BUBBLE_APP_ID = 'khanowais0555';

// ─── DATA ────────────────────────────────────────────────────────────────────

const books = [
  { author: "Priya Sharma",       title: "The Winding Ganges",                         isbn: "978-81-234-5678-9", genre: "Literary Fiction",     status: "Published",     pub_date: "04/01/2022", mrp: "399", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Priya Sharma",       title: "City of Lights: Mumbai Untold",              isbn: "",                  genre: "Literary Fiction",     status: "In Production", pub_date: "",           mrp: "",    partner: "In-House",      platforms: "",                                                 rate: "12" },
  { author: "Rajesh Kumar",       title: "Delhi Diaries",                              isbn: "978-81-345-6789-0", genre: "Non-Fiction",          status: "Published",     pub_date: "09/15/2021", mrp: "349", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", rate: "12" },
  { author: "Rajesh Kumar",       title: "The Shadow Protocol",                        isbn: "978-81-456-7890-1", genre: "Thriller",             status: "Published",     pub_date: "03/20/2023", mrp: "449", partner: "Epitome Books", platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Ananya Singh",       title: "Bangalore Blues",                            isbn: "978-81-567-8901-2", genre: "Contemporary Fiction",  status: "Published",    pub_date: "05/01/2023", mrp: "299", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            rate: "12" },
  { author: "Ananya Singh",       title: "Digital Dhruv: A Coder's Journey",           isbn: "978-81-678-9012-3", genre: "Tech Memoir",          status: "Published",     pub_date: "01/10/2024", mrp: "499", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Vikram Mehta",       title: "Voices of Madras",                           isbn: "978-81-789-0123-4", genre: "History",              status: "Published",     pub_date: "11/15/2020", mrp: "599", partner: "Repro India",   platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", rate: "12" },
  { author: "Vikram Mehta",       title: "The Monsoon Effect",                         isbn: "978-81-890-1234-5", genre: "Literary Fiction",     status: "Published",     pub_date: "07/20/2023", mrp: "349", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            rate: "12" },
  { author: "Kavita Nair",        title: "Petals and Prose",                           isbn: "978-81-901-2345-6", genre: "Poetry",               status: "Published",     pub_date: "08/15/2023", mrp: "249", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            rate: "12" },
  { author: "Suresh Patel",       title: "Building Bharat: Startup Stories",           isbn: "978-81-012-3456-7", genre: "Business",             status: "Published",     pub_date: "06/01/2019", mrp: "549", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", rate: "12" },
  { author: "Suresh Patel",       title: "The Next Unicorn: India's Startup Playbook", isbn: "",                  genre: "Business",             status: "In Production", pub_date: "",           mrp: "",    partner: "Epitome Books", platforms: "",                                                 rate: "12" },
  { author: "Meera Reddy",        title: "Hyderabad Mosaic",                           isbn: "978-81-123-4567-8", genre: "Non-Fiction",          status: "Published",     pub_date: "09/01/2023", mrp: "399", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Meera Reddy",        title: "The Algorithm",                              isbn: "",                  genre: "Thriller",             status: "In Production", pub_date: "",           mrp: "",    partner: "Repro India",   platforms: "",                                                 rate: "12" },
  { author: "Arjun Kapoor",       title: "Kolkata Monsoon",                            isbn: "978-81-234-5670-3", genre: "Literary Fiction",     status: "Published",     pub_date: "07/10/2022", mrp: "299", partner: "In-House",      platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Sunita Gupta",       title: "Rajputana Rhapsody",                         isbn: "978-81-345-6780-7", genre: "History",              status: "Published",     pub_date: "02/14/2021", mrp: "549", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", rate: "12" },
  { author: "Sunita Gupta",       title: "The Saffron Queen",                          isbn: "978-81-456-7891-8", genre: "Historical Fiction",   status: "Published",     pub_date: "01/20/2023", mrp: "449", partner: "Epitome Books", platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Ravi Krishnamurthy", title: "Flavours of Kongu",                          isbn: "978-81-567-8902-9", genre: "Food & Culture",       status: "Published",     pub_date: "10/05/2022", mrp: "499", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    rate: "12" },
  { author: "Ravi Krishnamurthy", title: "Coimbatore Chronicles",                      isbn: "978-81-678-9013-6", genre: "History",              status: "Published",     pub_date: "03/15/2024", mrp: "399", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            rate: "12" }
];

const royalties = [
  { book: "The Winding Ganges",                author: "Priya Sharma",       copies: "1500",  earned: "71820",  paid: "40000",  pending: "31820", last_payout: "03/31/2026", status: "Pending" },
  { book: "Delhi Diaries",                     author: "Rajesh Kumar",       copies: "2200",  earned: "92136",  paid: "92136",  pending: "0",     last_payout: "03/31/2026", status: "Paid" },
  { book: "The Shadow Protocol",               author: "Rajesh Kumar",       copies: "3100",  earned: "167028", paid: "130000", pending: "37028", last_payout: "03/31/2026", status: "Pending" },
  { book: "Bangalore Blues",                   author: "Ananya Singh",       copies: "800",   earned: "28704",  paid: "0",      pending: "28704", last_payout: "",            status: "Overdue" },
  { book: "Digital Dhruv: A Coder's Journey",  author: "Ananya Singh",       copies: "1800",  earned: "107784", paid: "107784", pending: "0",     last_payout: "03/31/2026", status: "Paid" },
  { book: "Voices of Madras",                  author: "Vikram Mehta",       copies: "1200",  earned: "86256",  paid: "40000",  pending: "46256", last_payout: "06/30/2025", status: "Overdue" },
  { book: "The Monsoon Effect",                author: "Vikram Mehta",       copies: "950",   earned: "39786",  paid: "20000",  pending: "19786", last_payout: "03/31/2026", status: "Pending" },
  { book: "Petals and Prose",                  author: "Kavita Nair",        copies: "600",   earned: "17928",  paid: "0",      pending: "17928", last_payout: "",            status: "Overdue" },
  { book: "Building Bharat: Startup Stories",  author: "Suresh Patel",       copies: "4500",  earned: "296460", paid: "296460", pending: "0",     last_payout: "03/31/2026", status: "Paid" },
  { book: "Hyderabad Mosaic",                  author: "Meera Reddy",        copies: "750",   earned: "35910",  paid: "20000",  pending: "15910", last_payout: "03/31/2026", status: "Pending" },
  { book: "Kolkata Monsoon",                   author: "Arjun Kapoor",       copies: "2800",  earned: "100464", paid: "100464", pending: "0",     last_payout: "03/31/2026", status: "Paid" },
  { book: "Rajputana Rhapsody",                author: "Sunita Gupta",       copies: "1100",  earned: "72468",  paid: "30000",  pending: "42468", last_payout: "06/30/2025", status: "Overdue" },
  { book: "The Saffron Queen",                 author: "Sunita Gupta",       copies: "900",   earned: "48492",  paid: "20000",  pending: "28492", last_payout: "06/30/2025", status: "Overdue" },
  { book: "Flavours of Kongu",                 author: "Ravi Krishnamurthy", copies: "3200",  earned: "191616", paid: "191616", pending: "0",     last_payout: "03/31/2026", status: "Paid" },
  { book: "Coimbatore Chronicles",             author: "Ravi Krishnamurthy", copies: "1400",  earned: "67032",  paid: "45000",  pending: "22032", last_payout: "03/31/2026", status: "Pending" }
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function getPage(browser) {
  const pages = await browser.pages();
  for (let i = pages.length - 1; i >= 0; i--) {
    try {
      if (!pages[i].isClosed()) {
        await pages[i].bringToFront();
        return pages[i];
      }
    } catch(e) {}
  }
  return await browser.newPage();
}

async function goToDataType(browser, typeName) {
  const page = await getPage(browser);

  // subtab=API is Bubble's correct URL param for App data
  const url = `https://bubble.io/page?id=${BUBBLE_APP_ID}&tab=Data&name=index&type_id=${typeName.toLowerCase()}&subtab=API`;
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  } catch(e) {}
  await sleep(6000);

  // Wait for New entry button — NO extra clicks, just wait
  try {
    await page.waitForFunction(
      () => Array.from(document.querySelectorAll('button')).some(b => b.textContent.trim().includes('New entry')),
      { timeout: 15000 }
    );
    console.log(`  ✅ Page ready: ${typeName}`);
  } catch(e) {
    const info = await page.evaluate(() => ({
      url: location.href,
      buttons: Array.from(document.querySelectorAll('button')).map(b => b.textContent.trim()).filter(t=>t).slice(0,10)
    }));
    console.log(`  ⚠ Button not found. URL: ${info.url}`);
    console.log(`  Buttons: ${JSON.stringify(info.buttons)}`);
  }
  return page;
}

async function clickNewEntry(page) {
  try {
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim().includes('New entry'));
      if (btn) btn.click();
    });
    await sleep(2000);
  } catch(e) { console.log(`  ⚠ clickNewEntry: ${e.message}`); }
}

async function clickCreate(page) {
  try {
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => {
        const t = b.textContent.trim();
        return t === 'Create' || t === 'Save' || t === 'Add';
      });
      if (btn) btn.click();
    });
    await sleep(1500);
  } catch(e) { console.log(`  ⚠ clickCreate: ${e.message}`); }
}

async function typeInField(page, fieldText, value) {
  if (!value && value !== 0) return;
  try {
    const focused = await page.evaluate((label) => {
      // Find all text nodes matching the label
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while (node = walker.nextNode()) {
        if (node.textContent.trim() === label) {
          let el = node.parentElement;
          for (let i = 0; i < 6; i++) {
            const inp = el ? el.querySelector('input:not([type=hidden]):not([type=checkbox]), textarea') : null;
            if (inp) { inp.focus(); inp.click(); return true; }
            el = el ? el.parentElement : null;
          }
        }
      }
      return false;
    }, fieldText);

    if (focused) {
      await sleep(200);
      await page.keyboard.down('Control');
      await page.keyboard.press('a');
      await page.keyboard.up('Control');
      await page.keyboard.type(String(value), { delay: 40 });
    } else {
      console.log(`    ⚠ Field not found: "${fieldText}"`);
    }
  } catch(e) { console.log(`    ⚠ typeInField "${fieldText}": ${e.message}`); }
  await sleep(300);
}

async function selectRefField(page, fieldText, searchValue) {
  if (!searchValue) return;
  try {
    const clicked = await page.evaluate((label) => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while (node = walker.nextNode()) {
        if (node.textContent.trim() === label) {
          let el = node.parentElement;
          for (let i = 0; i < 6; i++) {
            const inp = el ? el.querySelector('input') : null;
            if (inp) { inp.click(); inp.focus(); return true; }
            el = el ? el.parentElement : null;
          }
        }
      }
      return false;
    }, fieldText);

    if (clicked) {
      await sleep(500);
      await page.keyboard.type(searchValue.split(' ')[0], { delay: 60 });
      await sleep(1500);
      await page.keyboard.press('ArrowDown');
      await sleep(300);
      await page.keyboard.press('Enter');
      await sleep(600);
    } else {
      console.log(`    ⚠ Ref field not found: "${fieldText}"`);
    }
  } catch(e) { console.log(`    ⚠ selectRefField "${fieldText}": ${e.message}`); }
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

async function main() {
  const fs = require('fs');
  let execPath = null;
  for (const p of BROWSER_PATHS) {
    if (fs.existsSync(p)) { execPath = p; break; }
  }
  if (!execPath) {
    console.error('❌ Chrome/Edge not found!');
    process.exit(1);
  }
  console.log(`✅ Browser: ${execPath}`);

  const browser = await puppeteer.launch({
    executablePath: execPath,
    headless: false,
    defaultViewport: null,
    userDataDir: 'C:\\Users\\khano\\AppData\\Local\\Temp\\bubble_automation',
    args: [
      '--start-maximized',
      '--no-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-infobars',
      '--disable-dev-shm-usage'
    ],
    ignoreDefaultArgs: ['--enable-automation']
  });

  let page = await getPage(browser);

  // Remove automation detection
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  console.log('\n⏳ Browser khul raha hai...');
  try {
    await page.goto('https://bubble.io/home', { waitUntil: 'domcontentloaded', timeout: 20000 });
  } catch(e) {}
  await sleep(2000);

  console.log('\n✅ Bubble khul gaya!');
  console.log('   👉 Chrome mein Bubble login karo (agar jarurat ho)');
  console.log('   👉 Login ke baad yahan terminal mein ENTER dabaao...\n');
  process.stdin.resume();
  await new Promise(r => process.stdin.once('data', r));
  process.stdin.pause();

  // ── Books ──────────────────────────────────────────────────────────────────
  console.log('\n📖 Books insert kar raha hoon (18 total)...');
  page = await goToDataType(browser, 'book');

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    console.log(`  [${i+1}/18] → ${b.title}`);
    page = await getPage(browser);
    await clickNewEntry(page);
    await typeInField(page, 'title', b.title);
    await selectRefField(page, 'author', b.author);
    await typeInField(page, 'genre', b.genre);
    if (b.isbn) await typeInField(page, 'isbn', b.isbn);
    if (b.mrp) await typeInField(page, 'mrp', b.mrp);
    if (b.platforms) await typeInField(page, 'platforms', b.platforms);
    await typeInField(page, 'print_partner', b.partner);
    if (b.pub_date) await typeInField(page, 'publication_date', b.pub_date);
    await typeInField(page, 'royalty_rate', b.rate);
    await typeInField(page, 'status', b.status);
    await clickCreate(page);
  }
  console.log('✅ Books done!\n');

  // ── RoyaltyRecords ─────────────────────────────────────────────────────────
  console.log('💰 Royalty Records insert kar raha hoon (15 total)...');
  page = await goToDataType(browser, 'royaltyrecord');

  for (let i = 0; i < royalties.length; i++) {
    const r = royalties[i];
    console.log(`  [${i+1}/15] → ${r.book}`);
    page = await getPage(browser);
    await clickNewEntry(page);
    await selectRefField(page, 'author', r.author);
    await selectRefField(page, 'book', r.book);
    await typeInField(page, 'total_copies_sold', r.copies);
    await typeInField(page, 'total_royalty_earned', r.earned);
    await typeInField(page, 'royalty_paid', r.paid);
    await typeInField(page, 'royalty_pending', r.pending);
    if (r.last_payout) await typeInField(page, 'last_payout_date', r.last_payout);
    await typeInField(page, 'royalty_status', r.status);
    await clickCreate(page);
  }
  console.log('✅ Royalty Records done!');

  console.log('\n🎉 Saara data Bubble mein aa gaya! Browser check karo.');
  await sleep(5000);
  await browser.close();
}

main().catch(e => {
  console.error('❌ Error:', e.message);
  process.exit(1);
});
