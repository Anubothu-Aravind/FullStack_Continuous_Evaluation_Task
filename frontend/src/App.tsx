import { useState } from 'react';
import axios from 'axios';

interface Order {
    order_id?: number;
    customer_name: string;
    product_name: string;
    quantity: number;
    total_price: number;
    status: string;
}

function App() {
    const [orderId, setOrderId] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [totalPrice, setTotalPrice] = useState('');
    const [status, setStatus] = useState('Pending');
    const [orders, setOrders] = useState<Order[]>([]);

    function clearForm() {
        setOrderId('');
        setCustomerName('');
        setProductName('');
        setQuantity('1');
        setTotalPrice('');
        setStatus('Pending');
    }

    // INSERT ORDER
    async function insertOrder() {
        const order: Order = {
            customer_name: customerName,
            product_name: productName,
            quantity: Number(quantity),
            total_price: Number(totalPrice),
            status: status,
        };
        const response = await axios.post('http://localhost:9999/insertorder', order);
        console.log(response.data);
        clearForm();
        getAllOrders();
    }

    // RETRIEVE ALL ORDERS
    async function getAllOrders() {
        const response = await axios.get('http://localhost:9999/getall');
        setOrders(response.data);
    }

    // RETRIEVE ONE ORDER BY ID
    async function getOrderById() {
        const response = await axios.get(`http://localhost:9999/getorder/${orderId}`);
        setOrders(response.data);
    }

    // EDIT ORDER
    function editOrder(order: Order) {
        setOrderId(String(order.order_id));
        setCustomerName(order.customer_name);
        setProductName(order.product_name);
        setQuantity(String(order.quantity));
        setTotalPrice(String(order.total_price));
        setStatus(order.status);
    }

    // UPDATE ORDER
    async function updateOrder() {
        const response = await axios.put(`http://localhost:9999/update/${orderId}`, {
            customer_name: customerName,
            product_name: productName,
            quantity: Number(quantity),
            total_price: Number(totalPrice),
            status: status,
        });
        console.log(response.data);
        clearForm();
        getAllOrders();
    }

    // DELETE ORDER
    async function deleteOrder(id: number) {
        const response = await axios.delete(`http://localhost:9999/delete/${id}`);
        console.log(response.data);
        getAllOrders();
    }

    return (
        <div>
            <h2>Order Management</h2>

            <label>Order ID</label>
            <input
                type="number"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
            />
            <br /><br />

            <label>Customer Name</label>
            <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
            />
            <br /><br />

            <label>Product Name</label>
            <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
            />
            <br /><br />

            <label>Quantity</label>
            <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />
            <br /><br />

            <label>Total Price</label>
            <input
                type="number"
                step="0.01"
                value={totalPrice}
                onChange={(e) => setTotalPrice(e.target.value)}
            />
            <br /><br />

            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>
            <br /><br />

            <button onClick={insertOrder}>Save</button>
            <button onClick={updateOrder}>Update</button>
            <br /><br />
            <button onClick={getAllOrders}>Get All Orders</button>
            <button onClick={getOrderById}>Get Order By ID</button>

            <h2>Order Details</h2>
            <table border={3} align="center">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer Name</th>
                        <th>Product Name</th>
                        <th>Quantity</th>
                        <th>Total Price</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order.order_id}>
                            <td>{order.order_id}</td>
                            <td>{order.customer_name}</td>
                            <td>{order.product_name}</td>
                            <td>{order.quantity}</td>
                            <td>{order.total_price}</td>
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => editOrder(order)}>
                                    Edit
                                </button>
                                <button onClick={() => deleteOrder(order.order_id!)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;
