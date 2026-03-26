import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>Fashion Store</h2>
      <p>🛒 Cart: {cartCount}</p>
    </nav>
  );
}

export default Navbar;