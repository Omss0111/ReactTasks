import { useState } from "react";
import "./App.css";

const App = () => {
  const [products] = useState([
    {
      id: 1,
      name: "Wireless Earbuds",
      category: "Audio",
      price: 1999,
      image: "https://picsum.photos/id/1/400/300",
    },
    {
      id: 2,
      name: "Mechanical Keyboard",
      category: "Accessories",
      price: 3499,
      image: "https://picsum.photos/id/119/400/300",
    },
    {
      id: 3,
      name: "Laptop Backpack",
      category: "Bags",
      price: 1499,
      image: "https://picsum.photos/id/26/400/300",
    },
    {
      id: 4,
      name: "Smart Watch",
      category: "Wearables",
      price: 4299,
      image: "https://picsum.photos/id/175/400/300",
    },
  ]);
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      const updated = cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item,
    );
    setCart(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart
      .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
      .filter((item) => item.qty > 0);
    setCart(updated);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "SAVE10" || code === "SAVE20" || code === "FLAT500") {
      setAppliedCoupon(code);
      setMessage(`Coupon ${code} applied!`);
    } else {
      setAppliedCoupon("");
      setMessage("Invalid code. Use SAVE10, SAVE20, or FLAT500.");
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  let discount = 0;
  if (appliedCoupon === "SAVE10") discount = Math.round(subtotal * 0.1);
  if (appliedCoupon === "SAVE20") discount = Math.round(subtotal * 0.2);
  if (appliedCoupon === "FLAT500" && subtotal > 0) discount = 500;

  const finalBill = Math.max(0, subtotal - discount);

  return (
    <div className="shop-container">
      <div className="shop-header">
        <div>
          <h1>TechStore Cart</h1>
          <p className="subtitle">Welcome, Om Sawant</p>
        </div>
        <div className="cart-badge">Cart Items: {totalItems}</div>
      </div>

      <div className="shop-layout">
        <div className="products-section">
          <h2>Products ({products.length})</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
                <div className="product-body">
                  <span className="category-tag">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="product-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                  <button
                    className="btn-primary full-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h2>Your Cart ({totalItems})</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>
                        ₹{item.price.toLocaleString("en-IN")} × {item.qty} = ₹
                        {(item.price * item.qty).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="qty-controls">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQty(item.id)}
                        >
                          −
                        </button>
                        <span className="qty-value">{item.qty}</span>
                        <button
                          className="qty-btn"
                          onClick={() => increaseQty(item.id)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="btn-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="coupon-form">
                <input
                  type="text"
                  placeholder="SAVE10 / SAVE20 / FLAT500"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />
                <button className="btn-secondary" onClick={applyCoupon}>
                  Apply
                </button>
              </div>

              {message && (
                <p
                  className={appliedCoupon ? "msg-success" : "msg-error"}
                  style={{ fontSize: "0.85rem", marginBottom: 12 }}
                >
                  {message}
                </p>
              )}

              <div className="bill-summary">
                <div className="bill-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="bill-row discount-row">
                  <span>Discount</span>
                  <span>− ₹{discount.toLocaleString("en-IN")}</span>
                </div>
                <div className="bill-row final-row">
                  <span>Final Bill</span>
                  <span>₹{finalBill.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
