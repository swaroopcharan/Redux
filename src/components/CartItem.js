import React from "react";

function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  const subtotal = item.price * item.quantity;

  return (
    <tr>
      <td>{item.name}</td>
      <td>${item.price.toFixed(2)}</td>
      <td className="cart-quantity-cell">
        <button
          className="small-button"
          onClick={() => onDecrement(item.id)}
          aria-label="Decrease quantity"
        >
          -
        </button>
        <span className="quantity-value">{item.quantity}</span>
        <button
          className="small-button"
          onClick={() => onIncrement(item.id)}
          aria-label="Increase quantity"
        >
          +
        </button>
      </td>
      <td>${subtotal.toFixed(2)}</td>
      <td>
        <button
          className="small-button danger-button"
          onClick={() => onRemove(item.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default CartItem;
