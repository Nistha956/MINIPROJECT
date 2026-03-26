import React from "react";

function Cart({ cart, removeFromCart }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>No items in cart</p> : (
        cart.map(item => (
          <div key={item.id} className="cart-item">
            <h4>{item.name} - ${item.price}</h4>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;