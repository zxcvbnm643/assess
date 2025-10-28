// frontend/src/components/AddBookForm.jsx
import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const initial = { title: "", author: "", genre: "", price: "", stock: "", publishedYear: "" };

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    // basic client-side validation
    if (!form.title || !form.author || !form.genre || form.price === "") {
      return alert("Please fill required fields: title, author, genre, price");
    }
    setSubmitting(true);
    // cast numeric fields
    const payload = {
      title: form.title,
      author: form.author,
      genre: form.genre,
      price: parseFloat(form.price),
      stock: form.stock === "" ? 0 : parseInt(form.stock, 10),
      publishedYear: form.publishedYear ? parseInt(form.publishedYear, 10) : undefined
    };
    await onAdd(payload);
    setForm(initial);
    setSubmitting(false);
  };

  return (
    <Form onSubmit={onSubmit}>
      <h5>Add new book</h5>
      <Form.Group className="mb-2">
        <Form.Label>Title *</Form.Label>
        <Form.Control name="title" value={form.title} onChange={handleChange} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Author *</Form.Label>
        <Form.Control name="author" value={form.author} onChange={handleChange} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Genre *</Form.Label>
        <Form.Control name="genre" value={form.genre} onChange={handleChange} />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Price *</Form.Label>
        <Form.Control name="price" value={form.price} onChange={handleChange} type="number" step="0.01" />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Stock</Form.Label>
        <Form.Control name="stock" value={form.stock} onChange={handleChange} type="number" />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Label>Published Year</Form.Label>
        <Form.Control name="publishedYear" value={form.publishedYear} onChange={handleChange} type="number" />
      </Form.Group>

      <Button type="submit" disabled={submitting}>{submitting ? "Adding..." : "Add Book"}</Button>
    </Form>
  );
}
