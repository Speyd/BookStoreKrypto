import React, { useState } from "react";
import "./AddBookForm.css";
import { addBook } from "../../adminService";

const AddBookForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    imageUrl: "",
    priceEth: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addBook({
      ...form,
      priceEth: parseFloat(form.priceEth)
    });

    setForm({
      title: "",
      author: "",
      description: "",
      imageUrl: "",
      priceEth: ""
    });

    onSuccess();
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h3>Add Book</h3>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
        required
      />

      <input
        name="imageUrl"
        placeholder="Image URL"
        value={form.imageUrl}
        onChange={handleChange}
      />

      <input
        name="priceEth"
        type="number"
        placeholder="Price ETH"
        value={form.priceEth}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />

      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBookForm;