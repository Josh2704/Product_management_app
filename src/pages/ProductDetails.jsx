import React from "react";
import { useParams, Link } from "react-router-dom";

const ProductDetails = ({ products }) => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="app">
        <h2>Product not found.</h2>
        <Link to="/"><button>Back to Home</button></Link>
      </div>
    );
  }

  return (
    <div className="app">
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} className="product-info-image" />
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <p><strong>Specification:</strong> {product.specification}</p>
      <p><strong>Rating:</strong> ⭐ {product.rating}</p>
      <p><strong>Price:</strong> ₱{product.price}</p>
      <p><strong>Quantity:</strong> {product.quantity}</p>
      <p><strong>Subtotal:</strong> ₱{(product.price * product.quantity).toLocaleString()}</p>
      <Link to="/"><button>Back to Home</button></Link>
    </div>
  );
};

export default ProductDetails;
