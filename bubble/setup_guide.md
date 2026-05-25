# Bubble.io Setup Guide — BookLeaf Royalty Dashboard

## Overview
This guide walks through building the Author Royalty Dashboard in Bubble.io from scratch. Follow sections in order: Database → Privacy Rules → Pages → Workflows → API Connector.

---

## Part 1: Database (Data Types)

Go to **Data > Data types** and create the following types.

### 1.1 User (modify Bubble's default)
Add these fields to the built-in User type:

| Field Name      | Type    | Notes                              |
|-----------------|---------|------------------------------------|
| role            | text    | "author" or "admin"                |
| author_ref      | Author  | Link to Author record (if author)  |
| full_name       | text    |                                    |
| phone           | text    |                                    |

### 1.2 Author
| Field Name      | Type    | Notes                              |
|-----------------|---------|------------------------------------|
| name            | text    |                                    |
| email           | text    | Used for notifications             |
| phone           | text    |                                    |
| city            | text    |                                    |
| pen_name        | text    | Optional                           |
| bio             | text    |                                    |
| joined_date     | date    |                                    |
| bubble_user     | User    | Links to the User account          |

### 1.3 Book
| Field Name         | Type    | Notes                                          |
|--------------------|---------|------------------------------------------------|
| author             | Author  |                                                |
| title              | text    |                                                |
| isbn               | text    | Optional (null if In Production)               |
| genre              | text    |                                                |
| status             | text    | "Published" / "In Production"                  |
| publication_date   | date    | Optional (null if In Production)               |
| mrp                | number  | in ₹                                           |
| print_partner      | text    | "In-House" / "Repro India" / "Epitome Books"   |
| platforms          | list of text | e.g. ["Amazon", "Flipkart"]               |
| royalty_rate       | number  | Default 12 (percentage)                        |

### 1.4 RoyaltyRecord
| Field Name           | Type    | Notes                                  |
|----------------------|---------|----------------------------------------|
| book                 | Book    |                                        |
| author               | Author  | Denormalised for quick lookups         |
| total_copies_sold    | number  |                                        |
| total_royalty_earned | number  | in ₹                                   |
| royalty_paid         | number  | in ₹                                   |
| royalty_pending      | number  | in ₹ (computed: earned - paid)         |
| last_payout_date     | date    |                                        |
| royalty_status       | text    | "Paid" / "Pending" / "Overdue"         |

### 1.5 PayoutHistory
| Field Name      | Type          | Notes                        |
|-----------------|---------------|------------------------------|
| royalty_record  | RoyaltyRecord |                              |
| author          | Author        | Denormalised                 |
| payout_date     | date          |                              |
| amount          | number        | in ₹                         |
| quarter         | text          | e.g. "Q1 2024-25"            |
| reference       | text          | e.g. "BL-PAY-2024-001"       |

### 1.6 NotificationLog
| Field Name      | Type    | Notes                                     |
|-----------------|---------|-------------------------------------------|
| author          | Author  |                                           |
| triggered_at    | date    | When admin clicked the button             |
| processed_at    | date    | When n8n completed                        |
| status          | text    | "Pending" / "Success" / "Failed"          |
| email_content   | text    | AI-generated email (stored after success) |
| error_message   | text    | Set on failure                            |
| triggered_by    | User    | Admin who triggered it                    |

---

## Part 2: Importing Data

### Method: Bubble's Bulk Data Import (CSV)
Go to **Data > App data** → click the data type → click **Upload** (top right).

Use the CSV files in `data/bubble_import/` folder OR manually create records.

**Import order matters** (due to relationships):
1. Authors first
2. Books (reference Author by Unique ID)
3. RoyaltyRecord (reference Book and Author)
4. PayoutHistory (reference RoyaltyRecord and Author)

**Manual entry tip:** Use the Data tab in Bubble editor. For each Author record, note the Bubble-generated `_id` — you'll need it when creating Book records to set the `author` field.

---

## Part 3: Privacy Rules

Go to **Data > Privacy** for each data type.

### 3.1 Author
- **Everyone else**: no permissions checked
- **When Current User's role is "admin"**: ✅ Find this in searches, ✅ View all fields
- **When Current User's author_ref = This Author**: ✅ Find this in searches, ✅ View all fields

### 3.2 Book
- **Everyone else**: no permissions
- **When Current User's role is "admin"**: ✅ Find, ✅ View all
- **When Current User's author_ref's books contains This Book**: ✅ Find, ✅ View all

### 3.3 RoyaltyRecord
- **Everyone else**: no permissions
- **When Current User's role is "admin"**: ✅ Find, ✅ View all
- **When Current User's author_ref = This RoyaltyRecord's author**: ✅ Find, ✅ View all

### 3.4 PayoutHistory
- Same rules as RoyaltyRecord

### 3.5 NotificationLog
- **When Current User's role is "admin"**: ✅ Find, ✅ View all, ✅ Modify (for status updates)
- Authors: no access (this is internal)

---

## Part 4: Pages

Create these pages in **Design** tab:

| Page Name        | Purpose                            | Accessible By    |
|------------------|------------------------------------|------------------|
| index            | Login page                         | All              |
| author-dashboard | Author's royalty overview          | Authors only     |
| admin-overview   | All authors list + bulk trigger    | Admins only      |
| admin-detail     | Single author detail + trigger     | Admins only      |

### 4.1 Index (Login) Page
- Add a **Group** centered on page
- Inside: Email input, Password input, "Log In" button
- Button workflow: `Account > Log the user in` → then add conditional navigation:
  - When `Current User's role = "admin"` → Navigate to `admin-overview`
  - When `Current User's role = "author"` → Navigate to `author-dashboard`
- Add a text for error display, shown only when `There is an error message`

### 4.2 Author Dashboard Page

**Page load:** Add a conditional → if `Current User is not logged in` → Navigate to `index`; also if `Current User's role ≠ "author"` → Navigate to `index`

**Layout:**
```
[Header: "Welcome, [Current User's full_name]" | Logout button]

[Summary Cards Row]
  Card 1: Total Royalty Earned = Search for RoyaltyRecords where author = Current User's author_ref : sum of total_royalty_earned
  Card 2: Total Paid = same search : sum of royalty_paid
  Card 3: Total Pending = same search : sum of royalty_pending

[Royalty Status Badge - overall]
  Dynamic expression: 
    If any RoyaltyRecord's royalty_status = "Overdue" → Red
    Else if any = "Pending" → Yellow
    Else → Green

[Books Repeating Group]
  Data source: Search for Books where author = Current User's author_ref
  
  Each row shows:
  - Title, ISBN, Genre, Status badge
  - Publication Date, MRP, Print Partner
  - Platforms (join with comma)
  - Copies Sold, Total Earned, Paid, Pending
  - Last Payout Date
  - Royalty Status Badge (colour conditional on RoyaltyRecord's royalty_status)
    Green: royalty_status = "Paid"
    Yellow: royalty_status = "Pending"
    Red: royalty_status = "Overdue"
```

**Status Badge logic** (use a Shape or Text element with background colour):
- Create a Shape element inside the Repeating Group cell
- Set background colour conditionally:
  - `Current cell's Book's RoyaltyRecord's royalty_status = "Paid"` → colour: Green (#28A745)
  - `... = "Pending"` → colour: Orange/Yellow (#FFC107)
  - `... = "Overdue"` → colour: Red (#DC3545)

**Note:** To get a Book's RoyaltyRecord, use: `Search for RoyaltyRecords where book = Current cell's Book : first item`

### 4.3 Admin Overview Page

**Filters (use Custom States or URL params):**
- City filter: Dropdown with `Search for Authors : each Author's city` as options
- Payout status filter: Dropdown with options ["All", "Paid", "Pending", "Overdue"]
- Search input: text input for author name search

**Authors Repeating Group:**
- Data source: `Search for Authors` with constraints:
  - `city contains [city filter input's value]` (if not blank)
  - `name contains [search input's value]` (if not blank)
- Each row: Author name, city, total books count, total earned, total pending
- "View Details" button → Navigate to `admin-detail` with param `?author_id=[Current cell's Author's unique id]`

**Bulk Trigger Button ("Send Summaries to All with Pending Royalties"):**
- Workflow: Run a Backend Workflow (or loop in frontend)
- For each Author in `Search for Authors where RoyaltyRecord's royalty_pending > 0`:
  - Create NotificationLog record (status: "Pending")
  - Make API call to n8n webhook (see Part 5)

**Notification Log Section:**
- Repeating Group: `Search for NotificationLogs` sorted by triggered_at descending
- Columns: Author name, Triggered at, Processed at, Status (colour-coded), Email preview button

### 4.4 Admin Detail Page

- **Page data type:** Author (pass via URL parameter)
- On page load: Set page's author from URL param using `Get data from URL`

**Layout:**
```
[Author header: name, city, email, phone]

[Summary cards: same as author dashboard but for this specific author]

[Books table - same as author dashboard view]

[Payout History Repeating Group]
  Data: Search for PayoutHistory where author = Current Page's Author
  Sorted by payout_date descending

["Generate & Send Royalty Summary" Button]
  See workflow in Part 5

[Notification Log for this Author]
  Data: Search for NotificationLogs where author = Current Page's Author
  Show: triggered_at, status, email_content snippet
```

---

## Part 5: API Connector Setup (for n8n webhook)

Go to **Plugins** → Install **API Connector** plugin.

### Create API: "n8n Royalty Webhook"

**Authentication:** None (we pass the key in the header manually)

**Create a new API call:**
- Name: `Trigger Royalty Summary`
- Method: POST
- URL: `https://YOUR-N8N-URL/webhook/bookleaf-royalty-summary`
- Headers:
  - `x-api-key` : `YOUR_WEBHOOK_SECRET` (mark as private)
  - `Content-Type` : `application/json`
- Body type: JSON
- Body (use dynamic fields — mark parameters with `<param>` syntax):
```json
{
  "author_id": "<author_id>",
  "notification_log_id": "<notification_log_id>",
  "author": {
    "name": "<author_name>",
    "email": "<author_email>",
    "city": "<author_city>"
  },
  "books": <books_json>,
  "summary": {
    "total_earned": <total_earned>,
    "total_paid": <total_paid>,
    "total_pending": <total_pending>
  }
}
```

**Second API: "n8n Callback Handler" (Bubble Workflow API)**
This is what n8n will call back. Create a **Backend Workflow** in Bubble:
- Name: `update_notification_log`
- Parameters: `notification_log_id` (text), `status` (text), `email_content` (text), `processed_at` (text)
- Workflow steps:
  1. `Make changes to a thing` → find NotificationLog where Unique ID = notification_log_id → set status, email_content, processed_at
- Expose as public API: ✅ (Settings → API → Enable Data API and Workflow API)

---

## Part 6: Button Workflows

### 6.1 "Generate & Send Royalty Summary" (Admin Detail Page)

```
Step 1: Create thing (NotificationLog)
  - author = Current Page's Author
  - triggered_at = Current date/time
  - triggered_by = Current User
  - status = "Pending"
  → save as "New Log"

Step 2: API Connector → Trigger Royalty Summary
  - author_id = Current Page's Author's Unique ID
  - notification_log_id = Result of Step 1's Unique ID
  - author_name = Current Page's Author's name
  - author_email = Current Page's Author's email
  - author_city = Current Page's Author's city
  - books_json = [computed JSON of books + royalty data]
  - total_earned = Search for RoyaltyRecords (author=this) : sum total_royalty_earned
  - total_paid = Search for RoyaltyRecords (author=this) : sum royalty_paid
  - total_pending = Search for RoyaltyRecords (author=this) : sum royalty_pending

Step 3: Show notification "Royalty summary request sent. Check Notification Log for status."

Error handling:
  - Add a "Only when" condition on Step 2
  - If API returns error, add Step: Make changes to New Log → status = "Failed", error_message = "Webhook call failed"
  - Show error alert to admin
```

**Idempotency:** Add a condition to the button — only enabled when:
`Search for NotificationLogs where author = Current Page's Author AND status = "Pending" AND triggered_at > Current date/time minus 5 minutes : count = 0`

This prevents double-clicking from triggering duplicate workflows.

### 6.2 Bulk Trigger (Admin Overview Page)

```
Step 1: Find eligible authors
  Search for Authors where:
    Search for RoyaltyRecords where author = This Author AND royalty_pending > 0 : count > 0

Note: Bubble's frontend loops are limited. Use a Backend Workflow with recursive scheduling:
  - Backend Workflow "bulk_trigger_royalty":
    - Parameter: author_list (list of Authors)
    - Take first Author from list
    - Create NotificationLog + call n8n webhook
    - Schedule this same backend workflow with remaining authors (list minus first)
    - Stop when list is empty
```

---

## Part 7: Royalty Status Computation

The `royalty_status` field is set when importing data. For dynamic recalculation, add a Backend Workflow "recalculate_royalty_status" that:

1. Gets all RoyaltyRecords
2. For each:
   - If `royalty_pending = 0` → status = "Paid"
   - Else if `last_payout_date > Current date - 90 days` → status = "Pending"
   - Else → status = "Overdue" (last_payout_date > 90 days ago OR null with publication_date > 90 days ago)
3. Updates the RoyaltyRecord

Run this workflow on app load or via a scheduled trigger.

---

## Part 8: Test Accounts

Create these User records (via Data > App data > User > New entry):

| Email                          | Password     | Role   | Notes                    |
|--------------------------------|--------------|--------|--------------------------|
| admin@bookleaf.in              | Admin@123    | admin  | Full access              |
| priya.sharma@gmail.com         | Author@123   | author | Linked to Priya Sharma   |
| rajesh.kumar@gmail.com         | Author@123   | author | Linked to Rajesh Kumar   |
| sunita.gupta@gmail.com         | Author@123   | author | Has overdue royalties    |
| arjun.kapoor@gmail.com         | Author@123   | author | Fully paid up            |

For each author User, also set the `author_ref` field to the corresponding Author record.

---

## Common Bubble Gotchas

1. **Privacy rules block data in searches** — if your Repeating Group shows 0 results after setting privacy rules, double-check the "Find this in searches" checkbox is enabled for the right role.

2. **API Connector JSON body** — Bubble's API Connector sends parameters as strings by default. For the `books_json` array, use a Text field and build the JSON string manually using Bubble's text expressions, OR use a JavaScript plugin.

3. **Repeating Groups and relationships** — To show a Book's RoyaltyRecord data inside a Books Repeating Group, use: `Search for RoyaltyRecords where book = Current cell's Book : first item's [field]`

4. **Backend Workflows for bulk operations** — Bubble's frontend workflows can time out on large loops. Always use Backend Workflows (Settings > API > Enable) for bulk operations.

5. **URL parameters** — Pass Author ID via URL using `Send data to page` in navigation. On destination page, use `Get data from page URL` to retrieve it.
