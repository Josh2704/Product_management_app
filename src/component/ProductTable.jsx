import React from "react";
import { Link } from "react-router-dom";

const ProductTable = ({ products, updateQuantity }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Subtotal</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td>
              <img src={p.image} alt={p.name} className="product-image" />
            </td>
            <td>{p.name}</td>
            <td>{p.category}</td>
            <td>₱{p.price}</td>
            <td>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(p.id, -1)}>-</button>
                <span>{p.quantity}</span>
                <button onClick={() => updateQuantity(p.id, 1)}>+</button>
              </div>
            </td>
            <td>₱{(p.price * p.quantity).toLocaleString()}</td>
            <td>
              <Link to={`/product/${p.id}`}>
                <button>View Details</button>
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;
