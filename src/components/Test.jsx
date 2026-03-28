import React, { useState } from "react";
import "../css/dashboard.css";

/**
 * Main Dashboard Component
 */
const Dashboard = () => {
  // State to track active tab
  const [activeTab, setActiveTab] = useState("orders");

  // Mock user data
  const user = {
    name: "John Doe",
    email: "john@gmail.com",
    phone: "0712345678",
    image: "https://via.placeholder.com/100"
  };

  // Mock orders
  const orders = [
    { id: 1, name: "Excavator", price: "45,000/day", status: "Active" },
    { id: 2, name: "Bulldozer", price: "60,000/day", status: "Completed" }
  ];

  // Mock cart
  const cart = [
    { id: 1, name: "Crane", price: "80,000/day", duration: 2 }
  ];

  return (
    <div className="dashboard-container d-flex">
      
      {/* ================= SIDEBAR ================= */}
      <div className="sidebar p-3">
        <h4>Dashboard</h4>
        <ul>
          <li onClick={() => setActiveTab("orders")}>Orders</li>
          <li onClick={() => setActiveTab("cart")}>Cart</li>
          <li onClick={() => setActiveTab("add")}>Add Machine</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="main-content p-4 w-100">

        {/* ===== PROFILE CARD ===== */}
        <div className="card profile-card p-3 mb-4 d-flex align-items-center">
          <img src={user.image} alt="profile" className="profile-img" />
          <div className="ms-3">
            <h5>{user.name}</h5>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </div>
        </div>

        {/* ===== TABS ===== */}
        <div className="tabs mb-3">
          <button onClick={() => setActiveTab("orders")}>Orders</button>
          <button onClick={() => setActiveTab("cart")}>Cart</button>
          <button onClick={() => setActiveTab("add")}>Add Machine</button>
        </div>

        {/* ===== CONTENT SWITCHING ===== */}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <div className="row">
            {orders.map(order => (
              <div className="col-md-4" key={order.id}>
                <div className="card p-3 mb-3">
                  <h5>{order.name}</h5>
                  <p>{order.price}</p>
                  <span className={`badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CART */}
        {activeTab === "cart" && (
          <div>
            {cart.map(item => (
              <div className="card p-3 mb-3" key={item.id}>
                <h5>{item.name}</h5>
                <p>{item.price}</p>
                <p>Duration: {item.duration} days</p>
                <button className="btn btn-danger btn-sm">Remove</button>
              </div>
            ))}
          </div>
        )}

        {/* ADD MACHINE */}
        {activeTab === "add" && (
          <AddMachine />
        )}

      </div>
    </div>
  );
};

/**
 * Add Machine Component
 */
const AddMachine = () => {
  const [mode, setMode] = useState("hire");

  return (
    <div className="card p-3">
      
      {/* Toggle */}
      <div className="mb-3">
        <button onClick={() => setMode("hire")}>Hire</button>
        <button onClick={() => setMode("sell")}>Sell</button>
      </div>

      {/* Hire Form */}
      {mode === "hire" && (
        <form>
          <input className="form-control mb-2" placeholder="Machine Name" />
          <input className="form-control mb-2" placeholder="Price per day" />
          <textarea className="form-control mb-2" placeholder="Description" />
          <button className="btn btn-primary">Add for Hire</button>
        </form>
      )}

      {/* Sell Form */}
      {mode === "sell" && (
        <form>
          <input className="form-control mb-2" placeholder="Machine Name" />
          <input className="form-control mb-2" placeholder="Selling Price" />
          <textarea className="form-control mb-2" placeholder="Description" />
          <button className="btn btn-success">Sell Machine</button>
        </form>
      )}

    </div>
  );
};

export default Dashboard;