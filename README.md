# Order Management System (Full Stack CRUD Application)

A full-stack **Order Management System** built as a Full Stack Continuous Evaluation Task using **MySQL**, **Express (TypeScript)**, and **React (Vite + TypeScript + Axios)**.

## Project Structure

```text
.
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── server.ts        # Express REST API connected to MySQL (port 9999)
├── frontend/
│   ├── package.json
│   ├── index.html
│   └── src/
│       └── App.tsx          # React CRUD UI using Axios
├── images/                  # Screenshots of the running application
├── sql_query.sql            # Database schema and seed data
├── .gitignore
└── README.md
```

## Database Setup

Run [sql_query.sql](./sql_query.sql) in MySQL to create `order_db` and populate the `orders` table:

```sql
CREATE DATABASE order_db;
use order_db;

CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    product_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending'
);
```

Update the MySQL pool credentials in [`backend/src/server.ts`](./backend/src/server.ts) if your local MySQL user/password differs.

## API Endpoints

Base URL: `http://localhost:9999`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health/welcome message |
| `POST` | `/insertorder` | Insert a new order (`customer_name`, `product_name`, `quantity`, `total_price`, `status`) |
| `GET` | `/getall` | Retrieve all orders |
| `GET` | `/getorder/:order_id` | Retrieve a single order by `order_id` |
| `PUT` | `/update/:order_id` | Update all fields of an order by `order_id` |
| `PATCH` | `/patch?order_id=<id>` | Update the `status` of an order |
| `DELETE` | `/delete/:order_id` | Delete an order by `order_id` |

## How to Run

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
Runs at `http://localhost:9999`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## Screenshots

### Home / Order Form
![Order Management Home](./images/01-home.png)

### Retrieve All Orders
![All Orders Table](./images/02-all-orders.png)

### Edit Order (Loaded into Form)
![Edit Order Form](./images/03-edit-order.png)

### Get Order By ID
![Get Order By ID](./images/04-get-by-id.png)

### Backend API Response (`GET /getall`)
![Backend API JSON Response](./images/05-backend-api.png)
