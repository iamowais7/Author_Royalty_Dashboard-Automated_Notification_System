# BookLeaf Author Royalty Dashboard & Automated Notification System
**Assignment 2 — Full-Stack Developer Position**

---

## Live Demo

| Item | Value |
|------|-------|
| Bubble App URL | https://khanowais0555.bubbleapps.io/version-test |
| Admin Login | khan.owais0555@gmail.com / Admin@123 |
| n8n Webhook | https://iamowais.app.n8n.cloud/webhook/bookleaf-royalty-summary |

---

## What Was Built

An **Author Royalty Dashboard & Automated Notification System** with end-to-end AI-powered email generation:

- **Bubble.io application** — Role-based Author portal + Admin portal
- **n8n automation workflow** — Webhook-triggered, AI-powered royalty email generation
- **Groq AI integration** — Generates personalised, professional royalty summary emails using `llama-3.3-70b-versatile`
- **Gmail integration** — Automatically delivers emails to authors

---

## Architecture

```
Admin clicks "Generate & Send Email" in Bubble
            │
            ▼
    Bubble (Toolbox JS)
    POST → n8n Webhook
    { author_name, book_title, royalty_status,
      royalty_earned, royalty_pending, author_email }
            │
            ▼
    n8n Workflow
    ├── Validate Auth & Payload
    ├── Build AI Prompt (Code node)
    ├── Call Groq API (Code node — llama-3.3-70b-versatile)
    ├── Send Email via Gmail
    └── Respond 200 OK
```

---

## Bubble App Pages

### 1. Login Page (`/index`)
- Email + Password login
- Redirects to admin dashboard if role = admin
- Redirects to author dashboard if role = author

### 2. Admin Dashboard (`/admin-dashboard`)
- Lists all Royalty Records with: Book title, Author, Status badge, Amounts
- **"Generate & Send Email"** button per row → triggers n8n workflow → sends AI-generated email
- Role-protected: redirects to login if not admin

### 3. Author Royalty Dashboard (`/author_royalty_dashboard`)
- Author sees only their own royalty records
- Privacy rules enforced at database level
- Shows book titles, royalty status, amounts earned/pending

---

## Database Schema

### Data Types in Bubble

| Type | Key Fields |
|------|-----------|
| **User** | email, role (admin/author), full_name, author_ref |
| **Author** | name, email, city, phone, bubble_user (link to User) |
| **Book** | title, genre, isbn, mrp, status, publication_date, print_partner, platforms, royalty_rate, author |
| **RoyaltyRecord** | author, book, status (Paid/Pending/Overdue), amount_paid, amount_pending |
| **NotificationLog** | author, status, triggered_at, email_content |
| **PayoutHistory** | royalty_record, amount, payout_date, quarter, reference_number |

### Sample Data Loaded
- **6 Books**: The Winding Ganges, City of Lights, Delhi Diaries, The Shadow Protocol, Bangalore Blues, Voices of Madras
- **5 Royalty Records**: Mix of Paid, Pending, Overdue statuses
- **1 Admin User**: khan.owais0555@gmail.com

---

## n8n Workflow Design

### Node Flow
```
Webhook Trigger
    │
    ▼
Validate Auth & Payload (Code node)
    │
    ▼
Auth OK? (IF node)
    ├── TRUE ──► Build AI Prompt (Code node)
    │                │
    │                ▼
    │           Call Groq API (Code node)
    │           [llama-3.3-70b-versatile]
    │                │
    │                ▼
    │           Send Email (Gmail node)
    │                │
    │                ▼
    │           Respond 200 OK
    │
    └── FALSE ──► Reject Unauthorized (401)
```

### Why Groq?
- Free tier with generous rate limits (no credit card required)
- `llama-3.3-70b-versatile` produces high-quality, professional email content
- Low latency (~1-2 seconds per generation)
- OpenAI-compatible API format

### AI Prompt Strategy

**System prompt** establishes BookLeaf's communication style:
- Warm, professional tone
- Transparent about financial figures
- Signs off as "The BookLeaf Publishing Team"

**User message** passes:
- Author name and book details
- Royalty status (Paid/Pending/Overdue)
- Exact rupee amounts earned and pending
- Instructions to start with "Dear [Name]," and end professionally

### Security
- Webhook validates `x-api-key` header (`bl-bookleaf-secret-2026`)
- Requests without valid key return 401 Unauthorized
- Gmail credentials stored securely in n8n credential store

---

## Privacy Rules (Bubble)

| Data Type | Author Access | Admin Access |
|-----------|--------------|--------------|
| Author | Own record only | All records |
| Book | Own books only | All books |
| RoyaltyRecord | Own records only | All records |
| NotificationLog | None | All records |
| User | Own record only | All records |

Privacy rule condition: `This RoyaltyRecord's author's bubble_user is Current User`

---

## How It Works — Step by Step

1. Admin logs in → lands on Admin Dashboard
2. Sees list of all royalty records with status badges
3. Clicks **"Generate & Send Email"** for an author
4. Bubble's Toolbox JavaScript sends POST request to n8n webhook
5. n8n validates the request
6. AI builds a personalised royalty summary email
7. Gmail node sends the email to the author's email address
8. Email arrives in author's inbox within ~3-5 seconds

---

## Known Limitations & What I'd Improve

1. **Dynamic data binding** — Currently the button sends hardcoded demo data. In production, it would send `Current Cell's RoyaltyRecord's` dynamic values. The button is inside a repeating group but the Bubble cell context wasn't accessible in the Toolbox workflow — a custom state or page parameter approach would fix this cleanly.

2. **Author dashboard data** — The author_royalty_dashboard page needs the Author records linked to User records via the `bubble_user` field for privacy rules to work correctly for individual author logins.

3. **Bulk notification** — Currently one email at a time. Production would use a Backend Workflow loop to trigger all authors in a single admin action.

4. **Email HTML formatting** — Currently sends plain text. Production would use an HTML template with BookLeaf branding.

5. **NotificationLog update** — The n8n callback to Bubble's API to log notification status is not active in the demo (placeholder URL). In production, this would record each notification attempt with timestamp and status.

---

## Files in This Repository

```
├── data/
│   ├── bookleaf_sample_data.json     ← Sample data reference
│   ├── console_books.js              ← Browser console script (attempted automation)
│   └── bubble_import/
│       ├── authors.csv
│       ├── books.csv
│       └── royalty_records.csv
│
├── n8n/
│   └── bookleaf_royalty_workflow.json ← Original workflow (reference)
│
├── bubble/
│   └── setup_guide.md               ← Bubble configuration guide
│
└── README.md                        ← This file
```

---

## Learning Notes (Bubble was new to me)

**What was counterintuitive:**
- Privacy rules operate at the query level — forgetting "Find this in searches" makes data invisible even when viewing permissions are set
- Bubble's API Connector "Use as: Action" setting must be saved AND the call must be initialized with a mock response before it appears in workflow editor
- Toolbox plugin's "Run javascript" params don't inherit repeating group cell context

**What clicked quickly:**
- Visual workflow builder for if/then logic
- Data type relationships map well to relational DB thinking
- n8n's Code node + `this.helpers.httpRequest()` for reliable API calls

**Time spent:** ~3 days (new to both Bubble and n8n)
