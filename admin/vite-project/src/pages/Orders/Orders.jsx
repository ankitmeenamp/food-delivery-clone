
import React, { useEffect, useState } from 'react';
import './Orders.css';
import axios from 'axios';
import {toast} from "react-toastify"

const Orders = () => {
  const url = 'http://localhost:4000';
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all orders
  const fetchAllOrders = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${url}/api/order/list`
      );

      if (response.data.success) {
        setOrders(response.data.data || []);
        console.log(response.data.data);
        
      } else {
        toast.error("Error")
        console.error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update order status
  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        `${url}/api/order/status`,
        {
          orderId,
          status: event.target.value,
        }
      );

      if (response.data.success) {
        await fetchAllOrders();
      } else {
        alert(response.data.message || 'Unable to update status');
      }
    } catch (error) {
      console.error('Error updating order status:', error);

      alert(
        error.response?.data?.message ||
        'Error updating order status'
      );
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="orders">
      <h3>Order Page</h3>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p className="no-orders">No orders found.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div className="order-item" key={order._id}>
              <div className="order-icon">
                <span>📦</span>
              </div>

              <div className="order-details">
                <p className="order-items">
                  {order.items?.map((item, index) => (
                    <span key={index}>
                      {item.name || item.title || 'Food'} ×
                      {item.quantity}
                      {index < order.items.length - 1
                        ? ', '
                        : ''}
                    </span>
                  ))}
                </p>

                <p className="order-customer">
                  {order.address?.firstName || order.address?.name || 'Customer'}{' '}
                  {order.address?.lastName || ''}
                </p>

                <div className="order-address">
                  <p>{order.address?.street || ''}</p>
                  <p>
                    {order.address?.city || ''}
                    {order.address?.state
                      ? `, ${order.address.state}`
                      : ''}
                  </p>
                  <p>{order.address?.phone || ''}</p>
                </div>
              </div>

              <div className="order-summary">
                <p>
                  <strong>Items:</strong>{' '}
                  {order.items?.length || 0}
                </p>

                <p>
                  <strong>Amount:</strong> ₹
                  {order.amount ?? order.totalAmount ?? 0}
                </p>

                <p>
                  <strong>Payment:</strong>{' '}
                  {order.payment
                    ? 'Online'
                    : 'Cash on Delivery'}
                </p>
              </div>

              <select
                className="order-status"
                value={order.status || 'Food Processing'}
                onChange={(event) =>
                  statusHandler(event, order._id)
                }
              >
                <option value="Food Processing">
                  Food Processing
                </option>
                <option value="Out for delivery">
                  Out for delivery
                </option>
                <option value="Delivered">
                  Delivered
                </option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
