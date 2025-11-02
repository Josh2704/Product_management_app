import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import ProductTable from "./component/ProductTable.jsx";
import AddProductForm from "./component/AddProductForm.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";

const App = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 2500,
      quantity: 0,
      description: "High-quality Bluetooth headphones with noise cancellation.",
      specification: "Battery: 20h, Bluetooth 5.3, Type-C Fast Charging",
      rating: 4.5,
      image:
        "https://static1.anpoimages.com/wordpress/wp-content/uploads/2023/08/audio-technica-ath-s220bt-wireless-headphones.jpeg",
    },
    {
      id: 2,
      name: "Gaming Keyboard",
      category: "Computer Accessories",
      price: 1800,
      quantity: 0,
      description: "RGB mechanical keyboard with anti-ghosting keys.",
      specification: "Switch Type: Blue, RGB Lighting, USB-C connection",
      rating: 4.2,
      image:
        "https://tse2.mm.bing.net/th/id/OIP.YEqIOqhGxyfrNGi3oUZ0eQHaEn?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 3,
      name: "Smartwatch Pro",
      category: "Wearables",
      price: 3200,
      quantity: 0,
      description: "Feature-packed smartwatch with fitness and heart-rate tracking.",
      specification: "Display: AMOLED, Battery: 7 days, Waterproof",
      rating: 4.7,
      image:
        "https://m.media-amazon.com/images/I/61ZjlBOp+rL.jpg",
    },
  ]);

  const addProduct = (newProduct) => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
  };

  const updateQuantity = (id, change) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(0, p.quantity + change) } : p
      )
    );
  };

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1> Product Management App</h1>
              <AddProductForm addProduct={addProduct} />
              <ProductTable
                products={products}
                updateQuantity={updateQuantity}
              />
              <div className="total">Overall Total: ₱{totalValue.toLocaleString()}</div>
            </>
          }
        />
        <Route
          path="/product/:id"
          element={<ProductDetails products={products} />}
        />
      </Routes>
    </div>
  );
};

export default App;
