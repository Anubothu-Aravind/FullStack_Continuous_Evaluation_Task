import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from './api';

interface Order {
  order_id?: number;
  customer_name: string;
  product_name: string;
  quantity: number;
  total_price: number;
  status: string;
}

function Orders() {
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [totalPrice, setTotalPrice] = useState('');
  const [status, setStatus] = useState('Pending');
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');

  // Automatically retrieve orders when the page loads
  useEffect(() => {
    getAllOrders();
  }, []);

  function clearForm() {
    setOrderId('');
    setCustomerName('');
    setProductName('');
    setQuantity('1');
    setTotalPrice('');
    setStatus('Pending');
  }

  // RETRIEVE ALL ORDERS
  async function getAllOrders() {
    try {
      const response = await API.get('/getall');
      if (Array.isArray(response.data)) {
        setOrders(response.data);
      } else {
        navigate('/login', { replace: true });
      }
    } catch (error) {
      setMessage('Unable to fetch orders');
    }
  }

  // RETRIEVE ONE ORDER BY ID
  async function getOrderById() {
    if (!orderId) {
      setMessage('Please enter order ID');
      return;
    }
    try {
      const response = await API.get('/getorder/' + orderId);
      if (Array.isArray(response.data)) {
        setOrders(response.data);
      } else {
        navigate('/login', { replace: true });
      }
    } catch (error) {
      setMessage('Unable to fetch order');
    }
  }

  // INSERT ORDER
  async function saveOrder() {
    if (!customerName || !productName || !totalPrice) {
      setMessage('Please fill customer name, product name and total price');
      return;
    }
    try {
      const order: Order = {
        customer_name: customerName,
        product_name: productName,
        quantity: Number(quantity),
        total_price: Number(totalPrice),
        status: status,
      };
      const response = await API.post('/insertorder', order);
      setMessage(typeof response.data === 'string' ? response.data : response.data.message);
      clearForm();
      getAllOrders();
    } catch (error) {
      setMessage('Unable to insert order');
    }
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
    if (!orderId || !customerName || !productName || !totalPrice) {
      setMessage('Please select an order and fill all details');
      return;
    }
    try {
      const response = await API.put('/update/' + orderId, {
        customer_name: customerName,
        product_name: productName,
        quantity: Number(quantity),
        total_price: Number(totalPrice),
        status: status,
      });
      setMessage(response.data.msg);
      clearForm();
      getAllOrders();
    } catch (error) {
      setMessage('Unable to update order');
    }
  }

  // DELETE ORDER
  async function deleteOrder(order_id: number) {
    try {
      const response = await API.delete('/delete/' + order_id);
      setMessage(response.data.msg);
      getAllOrders();
    } catch (error) {
      setMessage('Unable to delete order');
    }
  }

  // LOGOUT
  async function handleLogout() {
    try {
      const response = await API.post('/logout');
      setMessage(response.data.message);
      navigate('/login', { replace: true });
    } catch (error) {
      setMessage('Logout failed');
      console.log(error);
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h2>Order Management</h2>
        <button className="btn-danger" onClick={handleLogout}>Logout</button>
      </div>
      <hr />

      <h3>Order Details</h3>
      <div className="form-group">
        <label>Order ID:</label>
        <input
          type="number"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Customer Name:</label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Product Name:</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Total Price:</label>
        <input
          type="number"
          step="0.01"
          value={totalPrice}
          onChange={(e) => setTotalPrice(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Status:</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <button onClick={saveOrder}>Save</button>
      <button onClick={updateOrder}>Update</button>
      <button className="btn-secondary" onClick={getAllOrders}>Get All Orders</button>
      <button className="btn-secondary" onClick={getOrderById}>Get Order By ID</button>

      <p className="msg">{message}</p>
      <hr />

      <h3>Order List</h3>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer Name</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Total Price</th>
            <th>Status</th>
            <th>Actions</th>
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
                <button className="btn-secondary" onClick={() => editOrder(order)}>
                  Edit
                </button>
                <button className="btn-danger" onClick={() => deleteOrder(order.order_id!)}>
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

export default Orders;
