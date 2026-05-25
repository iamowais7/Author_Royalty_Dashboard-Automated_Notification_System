// Paste in Chrome Console on Bubble App Data > Books page
// Type 'allow pasting' first if prompted

(async () => {
  const books = [
    { title: "The Winding Ganges",                         author: "Priya",  genre: "Literary Fiction",     status: "Published",     pub: "04/01/2022", mrp: "399", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-234-5678-9", rate: "12" },
    { title: "City of Lights: Mumbai Untold",              author: "Priya",  genre: "Literary Fiction",     status: "In Production", pub: "",           mrp: "",    partner: "In-House",      platforms: "",                                                 isbn: "",                  rate: "12" },
    { title: "Delhi Diaries",                              author: "Rajesh", genre: "Non-Fiction",          status: "Published",     pub: "09/15/2021", mrp: "349", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", isbn: "978-81-345-6789-0", rate: "12" },
    { title: "The Shadow Protocol",                        author: "Rajesh", genre: "Thriller",             status: "Published",     pub: "03/20/2023", mrp: "449", partner: "Epitome Books", platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-456-7890-1", rate: "12" },
    { title: "Bangalore Blues",                            author: "Ananya", genre: "Contemporary Fiction", status: "Published",     pub: "05/01/2023", mrp: "299", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            isbn: "978-81-567-8901-2", rate: "12" },
    { title: "Digital Dhruv: A Coder's Journey",           author: "Ananya", genre: "Tech Memoir",          status: "Published",     pub: "01/10/2024", mrp: "499", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-678-9012-3", rate: "12" },
    { title: "Voices of Madras",                           author: "Vikram", genre: "History",              status: "Published",     pub: "11/15/2020", mrp: "599", partner: "Repro India",   platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", isbn: "978-81-789-0123-4", rate: "12" },
    { title: "The Monsoon Effect",                         author: "Vikram", genre: "Literary Fiction",     status: "Published",     pub: "07/20/2023", mrp: "349", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            isbn: "978-81-890-1234-5", rate: "12" },
    { title: "Petals and Prose",                           author: "Kavita", genre: "Poetry",               status: "Published",     pub: "08/15/2023", mrp: "249", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            isbn: "978-81-901-2345-6", rate: "12" },
    { title: "Building Bharat: Startup Stories",           author: "Suresh", genre: "Business",             status: "Published",     pub: "06/01/2019", mrp: "549", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", isbn: "978-81-012-3456-7", rate: "12" },
    { title: "The Next Unicorn: India's Startup Playbook", author: "Suresh", genre: "Business",             status: "In Production", pub: "",           mrp: "",    partner: "Epitome Books", platforms: "",                                                 isbn: "",                  rate: "12" },
    { title: "Hyderabad Mosaic",                           author: "Meera",  genre: "Non-Fiction",          status: "Published",     pub: "09/01/2023", mrp: "399", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-123-4567-8", rate: "12" },
    { title: "The Algorithm",                              author: "Meera",  genre: "Thriller",             status: "In Production", pub: "",           mrp: "",    partner: "Repro India",   platforms: "",                                                 isbn: "",                  rate: "12" },
    { title: "Kolkata Monsoon",                            author: "Arjun",  genre: "Literary Fiction",     status: "Published",     pub: "07/10/2022", mrp: "299", partner: "In-House",      platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-234-5670-3", rate: "12" },
    { title: "Rajputana Rhapsody",                         author: "Sunita", genre: "History",              status: "Published",     pub: "02/14/2021", mrp: "549", partner: "Epitome Books", platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store", isbn: "978-81-345-6780-7", rate: "12" },
    { title: "The Saffron Queen",                          author: "Sunita", genre: "Historical Fiction",   status: "Published",     pub: "01/20/2023", mrp: "449", partner: "Epitome Books", platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-456-7891-8", rate: "12" },
    { title: "Flavours of Kongu",                          author: "Ravi",   genre: "Food & Culture",       status: "Published",     pub: "10/05/2022", mrp: "499", partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                    isbn: "978-81-567-8902-9", rate: "12" },
    { title: "Coimbatore Chronicles",                      author: "Ravi",   genre: "History",              status: "Published",     pub: "03/15/2024", mrp: "399", partner: "In-House",      platforms: "Amazon,BookLeaf Store",                            isbn: "978-81-678-9013-6", rate: "12" },
  ];

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // Search in main page + all iframes
  function getAllDocs() {
    const docs = [document];
    for (const f of document.querySelectorAll('iframe')) {
      try { if (f.contentDocument) docs.push(f.contentDocument); } catch(e) {}
    }
    return docs;
  }

  function findButton(text) {
    for (const doc of getAllDocs()) {
      const btn = [...doc.querySelectorAll('button')].find(b => b.textContent.trim().includes(text));
      if (btn) return btn;
    }
    return null;
  }

  function setVal(inp, val) {
    const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    s.call(inp, val);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  }

  async function fillByLabel(label, value) {
    if (!value) return false;
    for (const doc of getAllDocs()) {
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.textContent.trim() === label) {
          let el = node.parentElement;
          for (let i = 0; i < 8; i++) {
            const inp = el?.querySelector('input:not([type=hidden]):not([type=checkbox]), textarea');
            if (inp) { inp.focus(); setVal(inp, String(value)); await sleep(100); return true; }
            el = el?.parentElement;
          }
        }
      }
    }
    console.warn('Field not found:', label);
    return false;
  }

  async function fillRef(label, searchText) {
    if (!searchText) return;
    for (const doc of getAllDocs()) {
      const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (node.textContent.trim() === label) {
          let el = node.parentElement;
          for (let i = 0; i < 8; i++) {
            const inp = el?.querySelector('input');
            if (inp) {
              inp.click(); inp.focus();
              setVal(inp, searchText);
              await sleep(1500);
              const opt = doc.querySelector('[class*="option"],[class*="suggestion"],[class*="result"],[class*="item"]');
              if (opt) { opt.click(); }
              else {
                inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', keyCode: 40, bubbles: true }));
                await sleep(400);
                inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
              }
              await sleep(500);
              return;
            }
            el = el?.parentElement;
          }
        }
      }
    }
  }

  async function clickBtn(text) {
    const btn = findButton(text);
    if (btn) { btn.click(); return true; }
    console.warn('Button not found:', text);
    return false;
  }

  // Debug: show what buttons exist
  const allBtns = getAllDocs().flatMap(d => [...d.querySelectorAll('button')].map(b => b.textContent.trim())).filter(t=>t).slice(0,20);
  console.log('Buttons on page:', allBtns);

  const newEntryBtn = findButton('New entry');
  if (!newEntryBtn) {
    console.error('❌ "New entry" button nahi mila. Pehle Books App data page pe jao phir script chalao.');
    console.log('Current URL:', location.href);
    return;
  }

  console.log('✅ "New entry" button mila! Books fill karna shuru...');

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    console.log(`[${i+1}/18] ${b.title}`);
    await clickBtn('New entry');
    await sleep(2000);
    await fillByLabel('title', b.title);
    await fillRef('author', b.author);
    await fillByLabel('genre', b.genre);
    if (b.isbn)     await fillByLabel('isbn', b.isbn);
    if (b.mrp)      await fillByLabel('mrp', b.mrp);
    if (b.platforms) await fillByLabel('platforms', b.platforms);
    await fillByLabel('print_partner', b.partner);
    if (b.pub)      await fillByLabel('publication_date', b.pub);
    await fillByLabel('royalty_rate', b.rate);
    await fillByLabel('status', b.status);
    await clickBtn('Create');
    await sleep(1500);
  }
  console.log('✅ All 18 books done!');
})();
