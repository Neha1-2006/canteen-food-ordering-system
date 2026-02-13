import React, { useState } from "react";

function App() {
  const menuItems = [
    { id: 1, name: "Idli", price: 30 },
    { id: 2, name: "Dosa", price: 50 },
    { id: 3, name: "Poori", price: 40 },
    { id: 4, name: "Veg Biryani", price: 80 },
    { id: 5, name: "Tea", price: 15 },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const totalAmount = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍽 Canteen Food Ordering System</h1>

      <h2>Menu</h2>
      {menuItems.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <span>
            {item.name} - ₹{item.price}
          </span>
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => addToCart(item)}
          >
            Add
          </button>
        </div>
      ))}

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            {item.name} - ₹{item.price}
          </div>
        ))
      )}

      <h3>Total: ₹{totalAmount}</h3>
    </div>
  );
}

export default App;