import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const products = [
    {
      id: 1,
      name: "Aloe Vera",
      price: 10,
      image:
        "https://images.unsplash.com/photo-1616627989397-5a43b39e48c8?auto=format&fit=crop&w=300&q=80",
      category: "Succulent",
    },
    {
      id: 2,
      name: "Snake Plant",
      price: 12,
      image:
        "https://images.unsplash.com/photo-1587496935485-4891d20d81f7?auto=format&fit=crop&w=300&q=80",
      category: "Indoor",
    },
    {
      id: 3,
      name: "Peace Lily",
      price: 15,
      image:
        "https://images.unsplash.com/photo-1622996347189-210a6c3bde8e?auto=format&fit=crop&w=300&q=80",
      category: "Flowering",
    },
    {
      id: 4,
      name: "Spider Plant",
      price: 8,
      image:
        "https://images.unsplash.com/photo-1600811962844-308a43f6cc2d?auto=format&fit=crop&w=300&q=80",
      category: "Indoor",
    },
  ];

  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
      <header className="header">
        <h1 onClick={() => setPage("home")}>🌿 Plantify</h1>
        <nav>
          <button onClick={() => setPage("shop")}>Shop</button>
          <button onClick={() => setPage("cart")}>Cart ({cart.length})</button>
        </nav>
      </header>

      {page === "home" && (
        <section className="landing">
          <div className="overlay">
            <h2>Welcome to Plantify</h2>
            <p>Bringing greenery closer — one plant at a time.</p>
            <button onClick={() => setPage("shop")}>Explore Plants</button>
          </div>
        </section>
      )}

      {page === "shop" && (
        <section className="products">
          <h2>Our Collection</h2>
          <div className="product-grid">
            {products.map((p) => (
              <div key={p.id} className="card">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p>${p.price}</p>
                <small>{p.category}</small>
                <button
                  onClick={() => addToCart(p)}
                  disabled={cart.find((item) => item.id === p.id)}
                >
                  {cart.find((item) => item.id === p.id)
                    ? "Added"
                    : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "cart" && (
        <section className="cart">
          <h2>Your Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <h4>{item.name}</h4>
                    <p>${item.price}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
          <button onClick={() => setPage("shop")} className="back-btn">
            Continue Shopping
          </button>
        </section>
      )}
 </div>
);
}
