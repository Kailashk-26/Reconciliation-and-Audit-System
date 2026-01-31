# Reconciliation & Audit System

A full-stack reconciliation and audit application that allows users to upload transaction files (CSV/XLSX), map fields, automatically reconcile records (Matched / Partial / Duplicate / Unmatched), visualize results on a dashboard, manually fix mismatches, and track all changes via an audit log.

This project is designed to simulate real-world financial reconciliation workflows.

---

## 🚀 Features

- Upload CSV / XLSX files
- Dynamic column mapping
- Record ingestion into MongoDB
- Automatic reconciliation engine
- Status classification:
  - Matched
  - Partial
  - Duplicate
  - Unmatched
- Dashboard with stats + donut chart
- Reconciliation table with inline editing
- Audit trail for every update
- Difference highlighting (DiffCell)
- Job-based processing
- Status filtering
- Responsive UI (React + Tailwind)

---

## 🏗️ Architecture

### Frontend (React)

- React + Vite
- Tailwind CSS for styling
- Recharts for dashboard visualization
- Axios for API communication
- React Router for navigation

**Main Pages:**

- **Upload Page** – file upload + mapping + preview
- **Dashboard** – summary cards + donut chart
- **Reconciliation** – detailed records + inline edit
- **Audit** – history of changes per record

**Key Components:**

- `MappingTable` – maps file columns to system fields
- `StatusChart` – donut chart visualization
- `DiffCell` – highlights mismatched fields
- `Navbar`

---

### Backend (Node.js + Express)

- Express REST API
- MongoDB with Mongoose
- CSV parsing (`csv-parser`)
- XLSX parsing (`xlsx`)

**Core Services:**

#### Upload Flow

1. File uploaded
2. Rows parsed (CSV/XLSX)
3. Columns mapped dynamically
4. Records inserted into MongoDB
5. Reconciliation job triggered

#### Reconciliation Engine

Located in:  
`services/reconciliation.ser.js`

**Flow:**

1. Fetch all Records by `uploadId`
2. Group records by `transactionId`
3. For each group:
   - **EXACT** → Matched
   - Same reference + variance → Partial
   - Otherwise → Duplicate
4. Remaining single records → Unmatched
5. Results stored in `Reconciliations` collection

Rules are configurable via:  
`configs/rules.js`

**Example:**

```js
export default {
  exact: ["transactionId", "amount"],
  partial: {
    field: "referenceNumber",
    variancePercent: 60,
  },
};
```

---

## Data Models

**Record**

- uploadId
- transactionId
- amount
- referenceNumber
- date

**Reconciliation**

- recordId
- status
- mismatchedFields

**UploadJob**

- status
- records

**Audit Log**

- recordId
- oldValue
- newValue
- user
- timestamp

---

## 🔄 Reconciliation Logic Summary

For each transaction group:

**Matched**  
All fields in `rules.exact` are identical

**Partial**  
Same `referenceNumber`  
Amount difference within configured variance

**Duplicate**  
Same `transactionId` but outside partial tolerance

**Unmatched**  
Single record with no pair

**Priority Order:**  
Matched → Partial → Duplicate → Unmatched

---

## 🧪 Test Data

A provided XLSX sample files in uploads/ folder in Backend:

- Matched cases
- Partial cases
- Duplicate cases
- Unmatched cases

Used to validate end-to-end reconciliation.

---

## ✅ Assumptions

- `transactionId` uniquely identifies logical transactions
- Partial matches must share the same `referenceNumber`
- Variance percentage is configurable
- Uploaded files contain clean headers
- Date column is present and parsable
- Only one primary sheet is processed per XLSX
- Reconciliation runs synchronously after upload
- Single-user environment (no concurrent reconciliation jobs)

---

## ⚖️ Trade-offs

1. **Simplicity vs Performance**  
   Reconciliation runs in application memory:
   - Easier to debug
   - Clear logic flow  
     Trade-off:
   - Not optimized for very large datasets (100k+ rows)

2. **Sequential Processing**  
   Each reconciliation entry is created with `await` inside loops.
   - Pros: Deterministic, Easy auditing
   - Cons: Slower for large batches  
     (Bulk writes could improve performance.)

3. **Rule-Based Matching**  
   Uses configurable rules instead of ML/fuzzy matching.
   - Pros: Predictable, Transparent
   - Cons: Less flexible for complex real-world scenarios

4. **Frontend State Refresh**  
   After updates, data is refetched from backend.
   - Pros: Always consistent
   - Cons: Extra API calls

---

## 🚧 Limitations

- No background job queue (Bull / Redis not implemented)
- No pagination for large reconciliation tables
- No Modern UI/UX (features) used
- No bulk edit support
- No file size limits enforced
- No automated unit tests yet
- XLSX processing limited to first sheet
- Reconciliation is synchronous (can block on large uploads)
- Audit logs grow indefinitely (no retention policy)
