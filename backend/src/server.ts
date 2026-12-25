import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
const port = 9999;

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
    host: "localhost",
    user: "admin",
    password: "sql123",
    database: "order_db",
});

interface Order {
    order_id?: number;
    customer_name: string;
    product_name: string;
    quantity: number;
    total_price: number;
    status: string;
}

app.get("/", (req, res) => {
    res.send("order system!");
});

// post method - insert order
app.post("/insertorder", async (req, res) => {
    const order: Order = req.body;
    await pool.execute(
        "insert into orders (customer_name, product_name, quantity, total_price, status) values (?, ?, ?, ?, ?)",
        [
            order.customer_name,
            order.product_name,
            order.quantity ?? 1,
            order.total_price,
            order.status || "Pending",
        ]
    );
    res.send("order inserted successfully");
});

// get all orders
app.get("/getall", async (req, res) => {
    const [rows] = await pool.query("select * from orders");
    res.json(rows);
});

// get one order by order_id
app.get("/getorder/:order_id", async (req, res) => {
    const id = Number(req.params.order_id);
    const [rows] = await pool.execute("select * from orders where order_id = ?", [id]);
    res.json(rows);
});

// put method - update order
app.put("/update/:order_id", async (req, res) => {
    const order_id = Number(req.params.order_id);
    const order: Order = req.body;
    await pool.execute(
        "update orders set customer_name = ?, product_name = ?, quantity = ?, total_price = ?, status = ? where order_id = ?",
        [
            order.customer_name,
            order.product_name,
            order.quantity,
            order.total_price,
            order.status,
            order_id,
        ]
    );
    res.json({ msg: "updated successfully" });
});

// patch method - update order status
app.patch("/patch", async (req, res) => {
    const order_id = Number(req.query.order_id);
    const status = req.body.status;
    await pool.execute("UPDATE orders SET status = ? WHERE order_id = ?", [
        status,
        order_id,
    ]);
    res.send("Order updated successfully");
});

// delete method - delete order
app.delete("/delete/:order_id", async (req, res) => {
    const id = Number(req.params.order_id);
    await pool.execute("delete from orders where order_id = ?", [id]);
    res.json({ msg: "deleted successfully" });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
