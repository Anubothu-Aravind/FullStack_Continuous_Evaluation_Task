import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

const JWT_SECRET = "kluniversityvaddeswaram";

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

app.listen(9999, () => {
    console.log("Server running on port 9999");
});

// Register
app.post('/register', async (req, res) => {
    // Step 1: Get data from frontend
    const { name, email, password } = req.body;

    try {
        // Step 2: Check whether email already exists
        const [rows]: any = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);

        if (rows.length > 0) {
            return res.json({ message: 'Email already exists' });
        }

        // Step 3: Convert password into hash
        const hashedPassword = await bcrypt.hash(password, 12);

        // Step 4: Insert user into database
        await pool.execute('INSERT INTO users(name, email, password) VALUES (?, ?, ?)', [name, email, hashedPassword]);

        // Step 5: Send response
        res.json({ message: 'Registration successful' });
    } catch (error) {
        res.json({ message: 'Registration failed' });
    }
});

// Login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Step 1: Find user using email
        const [rows]: any = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);

        // Step 2: Check whether user exists
        if (rows.length === 0) {
            return res.json({ message: 'Invalid email or password' });
        }

        const user = rows[0];

        // Step 3: Compare entered password with stored hash
        const isValid = await bcrypt.compare(password, user.password);

        if (!isValid) {
            return res.json({ message: 'Invalid email or password' });
        }

        // Step 4: Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        // Step 5: Store JWT in HTTP-only cookie
        res.cookie('authToken', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000,
            path: '/'
        });

        // Step 6: Send successful response
        res.json({
            message: 'Login successful',
            name: user.name
        });
    } catch (error) {
        res.json({ message: 'Login failed' });
    }
});

function authenticate(req: any, res: any, next: any) {
    // Step 1: Read JWT from the cookie
    const token = req.cookies.authToken;

    // Step 2: Check whether token exists
    if (!token) {
        return res.json({ message: 'Please login first' });
    }

    try {
        // Step 3: Verify JWT
        const decoded = jwt.verify(token, JWT_SECRET);
        // Step 4: Store decoded information
        res.locals.user = decoded;
        // Step 5: Allow request to continue
        next();
    } catch (error) {
        return res.json({ message: 'Invalid or expired token' });
    }
}

app.get('/auth/me', authenticate, (req, res) => {
    res.json({
        message: 'You are authenticated',
        user: res.locals.user
    });
});

// Logout
app.post('/logout', (req, res) => {
    res.clearCookie('authToken', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: '/'
    });

    res.json({ message: 'Logout successful' });
});

app.get("/", (req, res) => {
    res.send("order system!");
});

// post method
app.post("/insertorder", authenticate, async (req, res) => {
    const order: Order = req.body;
    await pool.execute(
        "insert into orders (customer_name, product_name, quantity, total_price, status) values (?, ?, ?, ?, ?)",
        [order.customer_name, order.product_name, order.quantity, order.total_price, order.status]
    );
    res.send("order inserted successfully");
});

// get
app.get("/getall", authenticate, async (req, res) => {
    const [rows] = await pool.query("select * from orders");
    res.json(rows);
});

// get one example
app.get("/getorder/:order_id", authenticate, async (req, res) => {
    const id = Number(req.params.order_id);
    const [rows] = await pool.execute("select * from orders where order_id = ?", [id]);
    res.json(rows);
});

// put example
app.put("/update/:order_id", authenticate, async (req, res) => {
    const order_id = Number(req.params.order_id);
    const order: Order = req.body;
    await pool.execute(
        "update orders set customer_name=?, product_name=?, quantity=?, total_price=?, status=? where order_id=?",
        [order.customer_name, order.product_name, order.quantity, order.total_price, order.status, order_id]
    );
    res.json({ "msg": "updated successfully" });
});

// delete example
app.delete("/delete/:order_id", authenticate, async (req, res) => {
    const id = Number(req.params.order_id);
    await pool.execute("delete from orders where order_id=?", [id]);
    res.json({ "msg": "deleted successfully" });
});

// patch example
app.patch("/patch", authenticate, async (req, res) => {
    const order_id = Number(req.query.order_id);
    const status = req.body.status;
    await pool.execute("UPDATE orders SET status = ? WHERE order_id = ?", [status, order_id]);
    res.send("Order updated successfully");
});
