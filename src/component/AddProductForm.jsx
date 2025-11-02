import React, { useState } from "react";

const AddProductForm = ({ addProduct }) => {
  const [form, setForm] = useState({
    image: "",
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((val) => val === "")) {
      alert("Please fill in all fields!");
      return;
    }
    addProduct({
      ...form,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity),
    });
    setForm({
      image: "",
      name: "",
      category: "",
      description: "",
      specification: "",
      rating: "",
      price: "",
      quantity: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md mb-6 max-w-3xl mx-auto"
    >
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">
         Add New Product
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {[
          "image",
          "name",
          "category",
          "description",
          "specification",
          "rating",
          "price",
          "quantity",
        ].map((field) => (
          <input
            key={field}
            type={field === "price" || field === "quantity" ? "number" : "text"}
            name={field}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-lg"
          />
        ))}
      </div>
      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Add Product
      </button>
    </form>
  );
};

export default AddProductForm;
