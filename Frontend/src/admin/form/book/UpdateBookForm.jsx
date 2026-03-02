import React, { useState } from "react";
import { updateBook } from "../../adminService";
import "./UpdateBookForm.css";

const UpdateBookForm = ({ bookId, onSuccess }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    imageUrl: "",
    priceEth: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateBook(bookId, {
      ...form,
      priceEth: form.priceEth ? parseFloat(form.priceEth) : null
    });

    setIsOpen(false);
    onSuccess();
  };

  return (
    <div className="update-wrapper">
      <button
        className="edit-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Cancel" : "Edit"}
      </button>

      <form className={`admin-form ${isOpen ? "open" : ""}`} onSubmit={handleSubmit}>
        <input name="title" placeholder="New Title" value={form.title} onChange={handleChange} />
        <input name="author" placeholder="New Author" value={form.author} onChange={handleChange} />
        <input name="imageUrl" placeholder="New Image URL" value={form.imageUrl} onChange={handleChange} />
        <input name="priceEth" type="number" placeholder="New Price" value={form.priceEth} onChange={handleChange} />
        <textarea name="description" placeholder="New Description" value={form.description} onChange={handleChange} />
        <div> <button type="submit">Save</button></div>
       
      </form>
    </div>
  );
};

export default UpdateBookForm;