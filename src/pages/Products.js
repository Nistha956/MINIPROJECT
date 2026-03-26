import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Summer Dress", price: 49.99, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Denim Jacket", price: 89.99, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Sneakers", price: 59.99, image: "https://via.placeholder.com/150" }
];

function Products({ addToCart }) {
  return (
    <div className="products">
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
  );
}

export default Products;