# 📦 Order Management System (OMS)

A production-ready Order Management System built with a scalable **Node.js/Express** backend and a high-performance **React/Vite** frontend. This application demonstrates advanced architectural principles including Clean Architecture, pessimistic database locking, and advanced React hook optimizations.

---

## 🚀 Tech Stack & Core Libraries

**Backend:**
* **Node.js & Express.js** — REST API routing and logic.
* **MySQL & Sequelize ORM** — Relational database modeling and querying.
* **Joi** — Rigorous schema validation and security stripping.
* **express-async-handler** — Generic promise rejection handlers mapped to a global error layer.

**Frontend:**
* **React 19 (via Vite)** — Lightning-fast ES modules compiler.
* **Redux Toolkit** — App-wide immutable state management.
* **React Router v6** — Client-side navigation.
* **Context API** — Global configuration and Universal Toast logic.
* **Vanilla CSS** — Custom, responsive, dark-mode 'Glassmorphism' UI design system.

---

## 🧠 Architectural Highlights

### Strict Clean Architecture (Backend)
The API logic isolates responsibilities strictly:
1. **Routes:** Defers to controllers, injects Joi schema validation.
2. **Controllers:** Pure functions resolving HTTP responses (no business logic).
3. **Services:** Complex business logic safely encapsulated.
4. **Repositories:** Sole interactors with Sequelize / SQL logic.

### 🛡️ Concurrency & ACID Integrity (Database)
Overselling is mathematically impossible. Within `orderService.js`, the app uses a **Managed Transaction** triggering a **Pessimistic Row Lock** (`LOCK.UPDATE`) on the MySQL Product row. If 50 users click "Buy" on the last item simultaneously, they are chronologically queued by the database—ensuring items are decremented sequentially and rejecting further orders with a `422 Insufficient Stock` cleanly.

### ⚡ Advanced React Performance Hooks (Frontend)
* **`useApi` (Custom Hook)**: Exposes a standardized `execute()` block to resolve any Promise handling UI `loading` and `error` states uniformly.
* **`useMemo`**: Used inside our `useProductStats` custom hook hook to calculate aggregate warehouse values only when the `productSlice` natively updates, avoiding expensive arithmetic array mapping during typical component re-renders. 
* **`useCallback`**: Attached natively to input handlers and submit functions, protecting functional referential integrity to prevent cascading child-component UI renders when filling out order forms.
* **Cross-slice Redux Synergies**: The `productSlice` listens instantly for the `createOrder.fulfilled` action dynamically updating the cached Product listing screen with fresh `remaining_stock` returned by the server, eliminating extra HTTP polling.

---

## 🛠️ Setup & Installation Instructions

### Prerequisites
* **Node.js** (v18+ recommended)
* **MySQL** running locally on port `3306`

### 1. Backend Setup
Navigate into the backend and install dependencies:
```bash
cd backend
npm install
```

Configure your environment. Copy `.env.example` (or edit the `.env` directly) and insert your MySQL credentials:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=order_management_system
DB_USER=root
DB_PASSWORD=triveni@123
```

Boot the server:
```bash
npm run dev
```
*(Note: At startup, `init.js` will automatically connect to your MySQL database, synchronize all Sequelize associations, and cleanly seed initial dummy product payloads if none exist!)*

### 2. Frontend Setup
In a new terminal window:
```bash
cd frontend
npm install
```
Start the Vite development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173` to interact with the application.

---

## 🧪 Validated Test Scenarios

The APIs are fundamentally guarded against standard race conditions:
1. **Quantity > Stock:** Fails gracefully (422 response) without breaching constraints.
2. **Valid Decrements:** Saved via exact arithmetic operations explicitly chained directly to the `product` Object utilizing the locked transaction payload. 
3. **Invalid Product:** Bypasses logic safely natively dispatching a mapped 404 handler.
4. **Mass Concurrency:** The Sequelize pessimistic lock correctly resolves overlapping web requests preserving data isolation seamlessly. 
