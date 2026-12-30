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

INSERT INTO orders (customer_name, product_name, quantity, total_price, status) 
VALUES 
    ('Aarav Sharma', 'Wireless Mouse', 2, 1598.00, 'Delivered'),
    ('Priya Nair', 'Mechanical Keyboard', 1, 4500.00, 'Shipped'),
    ('Rohan Verma', 'USB-C Hub', 1, 1250.00, 'Pending'),
    ('Ananya Reddy', 'Laptop Stand', 3, 2997.00, 'Processing'),
    ('Vikram Singh', '27-inch Monitor', 1, 18500.00, 'Delivered'),
    ('Sneha Patel', 'Webcam HD', 2, 3400.00, 'Cancelled'),
    ('Karthik Rao', 'Noise Cancelling Headphones', 1, 8999.00, 'Shipped'),
    ('Meera Joshi', 'External SSD 1TB', 2, 15000.00, 'Pending');

select * from orders;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE not null,
    password VARCHAR(255)
);