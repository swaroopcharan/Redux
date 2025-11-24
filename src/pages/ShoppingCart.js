import React from "react";
import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem";

const PRODUCTS = [
  { id: 1, name: "Windows Laptop", price: 799.99 },
  { id: 2, name: "Headphones", price: 59.99 },
  { id: 3, name: "Keyboard", price: 39.99 },
  { id: 4, name: "Mouse", price: 24.99 },
  { id: 5, name: "Desktop", price: 1099.99},
];

const TAX_RATE = 0.08; 

function ShoppingCart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const handleIncrement = (id) => {
    dispatch({ type: "INCREMENT_QUANTITY", payload: id });
  };

  const handleDecrement = (id) => {
    dispatch({ type: "DECREMENT_QUANTITY", payload: id });
  };

  const handleRemove = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  const handleClearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <section className="page-container">
      <h1 className="page-title">Shopping Cart (Redux)</h1>

      {/* Products list */}
      <div className="card">
        <h2 className="card-title">Products</h2>
        <div className="products-list">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="product-item">
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <div className="product-price">
                  ${product.price.toFixed(2)}
                </div>
              </div>
              <button
                className="primary-button"
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="card">
        <h2 className="card-title">Your Cart</h2>

        {items.length === 0 ? (
          <p className="empty-message">
            Your cart is empty. Add a product to get started.
          </p>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Subtotal</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onIncrement={handleIncrement}
                      onDecrement={handleDecrement}
                      onRemove={handleRemove}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="secondary-button" onClick={handleClearCart}>
              Clear Cart
            </button>
          </>
        )}
      </div>
    </section>
  );
}

export default ShoppingCart;
