import React, { useState, useEffect } from "react";
import { updateBook } from "../../adminService";
import "./UpdateBookForm.css";

const UpdateBookForm = ({ book, bookId, onSuccess }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    imageUrl: "",
    priceEth: ""
  });

  // Инициализация формы из переданного book
  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        description: book.description || "",
        imageUrl: book.imageUrl || "",
        priceEth: book.priceEth !== undefined ? book.priceEth : ""
      });
    }
  }, [book]);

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
        <input 
          name="title" 
          placeholder="Title" 
          value={form.title} 
          onChange={handleChange} 
        />
        <input 
          name="author" 
          placeholder="Author" 
          value={form.author} 
          onChange={handleChange} 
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
          placeholder="Price (ETH)" 
          value={form.priceEth} 
          onChange={handleChange} 
        />
        <textarea 
          name="description" 
          placeholder="Description" 
          value={form.description} 
          onChange={handleChange} 
        />
        <div>
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  );
};

export default UpdateBookForm;