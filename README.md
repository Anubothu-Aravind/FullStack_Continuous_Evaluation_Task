# Order Management System (Full Stack CRUD Application)

A full-stack **Order Management System** built as a Full Stack Continuous Evaluation Task using **MySQL**, **Express (TypeScript)**, and **React (Vite + TypeScript + React Router + Axios)** with **JWT + HTTP-only cookie authentication**.

## Project Structure

```text
.
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── server.ts        # Express REST API + JWT cookie auth (port 9999)
├── frontend/
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── api.ts           # Axios instance (baseURL + withCredentials)
│       ├── main.tsx         # BrowserRouter wrapper + CSS import
│       ├── App.tsx          # Routes (/register, /login, /orders, /logout)
│       ├── App.css          # Basic styling
│       ├── Register.tsx     # Registration page
│       ├── Login.tsx        # Login page
│       ├── Logout.tsx       # Logout handler page
│       └── Orders.tsx       # Protected Order CRUD page
├── images/                  # Screenshots of the running application
├── sql_query.sql            # Database schema and seed data (orders & users)
├── .gitignore
└── README.md
```

## Database Setup

Run [sql_query.sql](./sql_query.sql) in MySQL to create `order_db` along with the `orders` and `users` tables:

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

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE not null,
    password VARCHAR(255)
);
```

Update the MySQL pool credentials in [`backend/src/server.ts`](./backend/src/server.ts) if your local MySQL user/password differs.

## Frontend Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `Navigate` | Redirects to `/register` |
| `/register` | `Register.tsx` | User registration form |
| `/login` | `Login.tsx` | User login form |
| `/orders` | `Orders.tsx` | Protected Order Management CRUD page |
| `/logout` | `Logout.tsx` | Clears auth cookie and redirects to `/login` |

## API Endpoints

Base URL: `http://localhost:9999`

### Authentication (JWT + HTTP-only Cookie)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/register` | Register a new user (`name`, `email`, `password` hashed with `bcrypt`) |
| `POST` | `/login` | Verify credentials and set HTTP-only `authToken` JWT cookie |
| `GET` | `/auth/me` | Check current authenticated user from cookie |
| `POST` | `/logout` | Clear the `authToken` cookie |

### Order CRUD (Protected by `authenticate` middleware)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Health/welcome message (public) |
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

### Login (`/login`)
![Login Page](./images/01-login.png)

### Register (`/register`)
![Register Page](./images/02-register.png)

### Order Management & List (`/orders`)
![All Orders Table](./images/04-all-orders.png)

### Edit Order (Loaded into Form)
![Edit Order Form](./images/05-edit-order.png)

### Get Order By ID
![Get Order By ID](./images/06-get-by-id.png)

### Backend Protected Route (Unauthenticated)
![Unauthenticated Response](./images/07-backend-unauth.png)

### Backend Auth Check (`GET /auth/me`)
![Authenticated User Response](./images/08-backend-auth.png)

### Backend API Response (`GET /getall`, Authenticated)
![Backend API JSON Response](./images/09-backend-api.png)
