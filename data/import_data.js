// BookLeaf Data Import Script
// Run: node import_data.js

const https = require('https');

const BUBBLE_APP = 'khanowais0555';
const BUBBLE_API_KEY = 'c44c92fa06ada42166b2d1f637c95024';
const BASE_URL = `https://${BUBBLE_APP}.bubbleapps.io/version-test/api/1.1/obj`;

// ─── HTTP Helper ───────────────────────────────────────────────────────────────
function bubblePost(type, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const options = {
      hostname: `${BUBBLE_APP}.bubbleapps.io`,
      path: `/version-test/api/1.1/obj/${type}`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${BUBBLE_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    };
    const req = https.request(options, (res) => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(raw);
          if (json.id) resolve(json.id);
          else reject(new Error(`No ID returned: ${raw}`));
        } catch(e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── DATA ─────────────────────────────────────────────────────────────────────
const authors = [
  { name: "Priya Sharma",        email: "priya.sharma@gmail.com",        phone: "+91-9876543210", city: "Mumbai",      pen_name: "",          bio: "Award-winning fiction author with a focus on contemporary Indian stories.", joined_date: "2021-03-15" },
  { name: "Rajesh Kumar",        email: "rajesh.kumar@gmail.com",         phone: "+91-9812345678", city: "Delhi",       pen_name: "R.K. Verma", bio: "Journalist turned author, specialising in non-fiction and thriller writing.", joined_date: "2020-07-22" },
  { name: "Ananya Singh",        email: "ananya.singh@gmail.com",         phone: "+91-9945678901", city: "Bangalore",   pen_name: "",          bio: "Software engineer by day, storyteller by night.", joined_date: "2022-01-10" },
  { name: "Vikram Mehta",        email: "vikram.mehta@gmail.com",         phone: "+91-9934567890", city: "Chennai",     pen_name: "V.M. Rajan", bio: "Historian and cultural researcher with a passion for South Indian heritage.", joined_date: "2019-11-05" },
  { name: "Kavita Nair",         email: "kavita.nair@gmail.com",          phone: "+91-9823456789", city: "Pune",        pen_name: "",          bio: "Poet and essayist exploring themes of identity and womanhood.", joined_date: "2022-08-20" },
  { name: "Suresh Patel",        email: "suresh.patel@gmail.com",         phone: "+91-9867890123", city: "Ahmedabad",   pen_name: "",          bio: "Serial entrepreneur and startup mentor.", joined_date: "2018-06-12" },
  { name: "Meera Reddy",         email: "meera.reddy@gmail.com",          phone: "+91-9856789012", city: "Hyderabad",   pen_name: "Meera R.", bio: "Former corporate professional turned author of urban fiction.", joined_date: "2023-02-14" },
  { name: "Arjun Kapoor",        email: "arjun.kapoor@gmail.com",         phone: "+91-9890123456", city: "Kolkata",     pen_name: "",          bio: "Bengali literary fiction writer with a knack for atmospheric storytelling.", joined_date: "2021-09-30" },
  { name: "Sunita Gupta",        email: "sunita.gupta@gmail.com",         phone: "+91-9901234567", city: "Jaipur",      pen_name: "Sunita Rajput", bio: "Historian and author of sweeping historical fiction set in Rajasthan.", joined_date: "2020-04-18" },
  { name: "Ravi Krishnamurthy",  email: "ravi.krishnamurthy@gmail.com",   phone: "+91-9778901234", city: "Coimbatore",  pen_name: "",          bio: "Culinary historian and food writer documenting Tamil Nadu's rich traditions.", joined_date: "2021-12-01" }
];

const booksData = [
  { author_email: "priya.sharma@gmail.com",       title: "The Winding Ganges",                      isbn: "978-81-234-5678-9", genre: "Literary Fiction",    status: "Published",     publication_date: "2022-04-01", mrp: 399,  print_partner: "Repro India",   platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "priya.sharma@gmail.com",       title: "City of Lights: Mumbai Untold",           isbn: "",                  genre: "Literary Fiction",    status: "In Production", publication_date: "",           mrp: 0,    print_partner: "In-House",       platforms: "",                                                    royalty_rate: 12 },
  { author_email: "rajesh.kumar@gmail.com",       title: "Delhi Diaries",                           isbn: "978-81-345-6789-0", genre: "Non-Fiction",         status: "Published",     publication_date: "2021-09-15", mrp: 349,  print_partner: "Epitome Books",  platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store",   royalty_rate: 12 },
  { author_email: "rajesh.kumar@gmail.com",       title: "The Shadow Protocol",                     isbn: "978-81-456-7890-1", genre: "Thriller",            status: "Published",     publication_date: "2023-03-20", mrp: 449,  print_partner: "Epitome Books",  platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "ananya.singh@gmail.com",       title: "Bangalore Blues",                         isbn: "978-81-567-8901-2", genre: "Contemporary Fiction", status: "Published",    publication_date: "2023-05-01", mrp: 299,  print_partner: "In-House",       platforms: "Amazon,BookLeaf Store",                               royalty_rate: 12 },
  { author_email: "ananya.singh@gmail.com",       title: "Digital Dhruv: A Coder's Journey",        isbn: "978-81-678-9012-3", genre: "Tech Memoir",         status: "Published",     publication_date: "2024-01-10", mrp: 499,  print_partner: "Repro India",    platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "vikram.mehta@gmail.com",       title: "Voices of Madras",                        isbn: "978-81-789-0123-4", genre: "History",             status: "Published",     publication_date: "2020-11-15", mrp: 599,  print_partner: "Repro India",    platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store",   royalty_rate: 12 },
  { author_email: "vikram.mehta@gmail.com",       title: "The Monsoon Effect",                      isbn: "978-81-890-1234-5", genre: "Literary Fiction",    status: "Published",     publication_date: "2023-07-20", mrp: 349,  print_partner: "In-House",       platforms: "Amazon,BookLeaf Store",                               royalty_rate: 12 },
  { author_email: "kavita.nair@gmail.com",        title: "Petals and Prose",                        isbn: "978-81-901-2345-6", genre: "Poetry",              status: "Published",     publication_date: "2023-08-15", mrp: 249,  print_partner: "In-House",       platforms: "Amazon,BookLeaf Store",                               royalty_rate: 12 },
  { author_email: "suresh.patel@gmail.com",       title: "Building Bharat: Startup Stories",        isbn: "978-81-012-3456-7", genre: "Business",            status: "Published",     publication_date: "2019-06-01", mrp: 549,  print_partner: "Epitome Books",  platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store",   royalty_rate: 12 },
  { author_email: "suresh.patel@gmail.com",       title: "The Next Unicorn: India's Startup Playbook", isbn: "",             genre: "Business",            status: "In Production", publication_date: "",           mrp: 0,    print_partner: "Epitome Books",  platforms: "",                                                    royalty_rate: 12 },
  { author_email: "meera.reddy@gmail.com",        title: "Hyderabad Mosaic",                        isbn: "978-81-123-4567-8", genre: "Non-Fiction",         status: "Published",     publication_date: "2023-09-01", mrp: 399,  print_partner: "Repro India",    platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "meera.reddy@gmail.com",        title: "The Algorithm",                           isbn: "",                  genre: "Thriller",            status: "In Production", publication_date: "",           mrp: 0,    print_partner: "Repro India",    platforms: "",                                                    royalty_rate: 12 },
  { author_email: "arjun.kapoor@gmail.com",       title: "Kolkata Monsoon",                         isbn: "978-81-234-5670-3", genre: "Literary Fiction",    status: "Published",     publication_date: "2022-07-10", mrp: 299,  print_partner: "In-House",       platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "sunita.gupta@gmail.com",       title: "Rajputana Rhapsody",                      isbn: "978-81-345-6780-7", genre: "History",             status: "Published",     publication_date: "2021-02-14", mrp: 549,  print_partner: "Epitome Books",  platforms: "Amazon,Flipkart,Notion Press Store,BookLeaf Store",   royalty_rate: 12 },
  { author_email: "sunita.gupta@gmail.com",       title: "The Saffron Queen",                       isbn: "978-81-456-7891-8", genre: "Historical Fiction",  status: "Published",     publication_date: "2023-01-20", mrp: 449,  print_partner: "Epitome Books",  platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "ravi.krishnamurthy@gmail.com", title: "Flavours of Kongu",                       isbn: "978-81-567-8902-9", genre: "Food & Culture",      status: "Published",     publication_date: "2022-10-05", mrp: 499,  print_partner: "Repro India",    platforms: "Amazon,Flipkart,BookLeaf Store",                      royalty_rate: 12 },
  { author_email: "ravi.krishnamurthy@gmail.com", title: "Coimbatore Chronicles",                   isbn: "978-81-678-9013-6", genre: "History",             status: "Published",     publication_date: "2024-03-15", mrp: 399,  print_partner: "In-House",       platforms: "Amazon,BookLeaf Store",                               royalty_rate: 12 }
];

const royaltyData = [
  { book_title: "The Winding Ganges",                   author_email: "priya.sharma@gmail.com",        copies: 1500,  earned: 71820,  paid: 40000,  pending: 31820, last_payout: "2026-03-31", status: "Pending" },
  { book_title: "Delhi Diaries",                        author_email: "rajesh.kumar@gmail.com",         copies: 2200,  earned: 92136,  paid: 92136,  pending: 0,     last_payout: "2026-03-31", status: "Paid" },
  { book_title: "The Shadow Protocol",                  author_email: "rajesh.kumar@gmail.com",         copies: 3100,  earned: 167028, paid: 130000, pending: 37028, last_payout: "2026-03-31", status: "Pending" },
  { book_title: "Bangalore Blues",                      author_email: "ananya.singh@gmail.com",         copies: 800,   earned: 28704,  paid: 0,      pending: 28704, last_payout: "",           status: "Overdue" },
  { book_title: "Digital Dhruv: A Coder's Journey",     author_email: "ananya.singh@gmail.com",         copies: 1800,  earned: 107784, paid: 107784, pending: 0,     last_payout: "2026-03-31", status: "Paid" },
  { book_title: "Voices of Madras",                     author_email: "vikram.mehta@gmail.com",         copies: 1200,  earned: 86256,  paid: 40000,  pending: 46256, last_payout: "2025-06-30", status: "Overdue" },
  { book_title: "The Monsoon Effect",                   author_email: "vikram.mehta@gmail.com",         copies: 950,   earned: 39786,  paid: 20000,  pending: 19786, last_payout: "2026-03-31", status: "Pending" },
  { book_title: "Petals and Prose",                     author_email: "kavita.nair@gmail.com",          copies: 600,   earned: 17928,  paid: 0,      pending: 17928, last_payout: "",           status: "Overdue" },
  { book_title: "Building Bharat: Startup Stories",     author_email: "suresh.patel@gmail.com",         copies: 4500,  earned: 296460, paid: 296460, pending: 0,     last_payout: "2026-03-31", status: "Paid" },
  { book_title: "Hyderabad Mosaic",                     author_email: "meera.reddy@gmail.com",          copies: 750,   earned: 35910,  paid: 20000,  pending: 15910, last_payout: "2026-03-31", status: "Pending" },
  { book_title: "Kolkata Monsoon",                      author_email: "arjun.kapoor@gmail.com",         copies: 2800,  earned: 100464, paid: 100464, pending: 0,     last_payout: "2026-03-31", status: "Paid" },
  { book_title: "Rajputana Rhapsody",                   author_email: "sunita.gupta@gmail.com",         copies: 1100,  earned: 72468,  paid: 30000,  pending: 42468, last_payout: "2025-06-30", status: "Overdue" },
  { book_title: "The Saffron Queen",                    author_email: "sunita.gupta@gmail.com",         copies: 900,   earned: 48492,  paid: 20000,  pending: 28492, last_payout: "2025-06-30", status: "Overdue" },
  { book_title: "Flavours of Kongu",                    author_email: "ravi.krishnamurthy@gmail.com",   copies: 3200,  earned: 191616, paid: 191616, pending: 0,     last_payout: "2026-03-31", status: "Paid" },
  { book_title: "Coimbatore Chronicles",                author_email: "ravi.krishnamurthy@gmail.com",   copies: 1400,  earned: 67032,  paid: 45000,  pending: 22032, last_payout: "2026-03-31", status: "Pending" }
];

// ─── MAIN ─────────────────────────────────────────────────────────────────────
async function main() {
  const authorIdMap = {};
  const bookIdMap = {};

  // 1. Insert Authors
  console.log('\n📚 Inserting Authors...');
  for (const a of authors) {
    try {
      const id = await bubblePost('author', {
        name: a.name, email: a.email, phone: a.phone,
        city: a.city, pen_name: a.pen_name, bio: a.bio, joined_date: a.joined_date
      });
      authorIdMap[a.email] = id;
      console.log(`  ✅ ${a.name} → ${id}`);
      await sleep(300);
    } catch(e) { console.error(`  ❌ ${a.name}: ${e.message}`); }
  }

  // 2. Insert Books
  console.log('\n📖 Inserting Books...');
  for (const b of booksData) {
    const authorId = authorIdMap[b.author_email];
    if (!authorId) { console.error(`  ❌ Author not found: ${b.author_email}`); continue; }
    try {
      const payload = {
        author: authorId, title: b.title, isbn: b.isbn,
        genre: b.genre, status: b.status, print_partner: b.print_partner,
        platforms: b.platforms, royalty_rate: b.royalty_rate
      };
      if (b.publication_date) payload.publication_date = b.publication_date;
      if (b.mrp > 0) payload.mrp = b.mrp;
      const id = await bubblePost('book', payload);
      bookIdMap[b.title] = id;
      console.log(`  ✅ "${b.title}" → ${id}`);
      await sleep(300);
    } catch(e) { console.error(`  ❌ "${b.title}": ${e.message}`); }
  }

  // 3. Insert RoyaltyRecords
  console.log('\n💰 Inserting Royalty Records...');
  for (const r of royaltyData) {
    const bookId = bookIdMap[r.book_title];
    const authorId = authorIdMap[r.author_email];
    if (!bookId || !authorId) { console.error(`  ❌ Missing IDs for: ${r.book_title}`); continue; }
    try {
      const payload = {
        book: bookId, author: authorId,
        total_copies_sold: r.copies, total_royalty_earned: r.earned,
        royalty_paid: r.paid, royalty_pending: r.pending, royalty_status: r.status
      };
      if (r.last_payout) payload.last_payout_date = r.last_payout;
      const id = await bubblePost('royaltyrecord', payload);
      console.log(`  ✅ Royalty for "${r.book_title}" → ${id}`);
      await sleep(300);
    } catch(e) { console.error(`  ❌ "${r.book_title}": ${e.message}`); }
  }

  console.log('\n🎉 Import complete! Check Bubble App data to verify.');
}

main().catch(console.error);
