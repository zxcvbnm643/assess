// frontend/src/components/EditBookModal.jsx
import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function EditBookModal({ book, onClose, onSave }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        genre: book.genre || "",
        price: book.price ?? "",
        stock: book.stock ?? 0,
        publishedYear: book.publishedYear ?? ""
      });
    }
  }, [book]);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async () => {
    // basic client validation
    if (!form.title || !form.author || !form.genre || form.price === "") {
      return alert("Title, author, genre, price required");
    }
    const payload = {
      title: form.title,
      author: form.author,
      genre: form.genre,
      price: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      publishedYear: form.publishedYear ? parseInt(form.publishedYear, 10) : undefined
    };
    await onSave(book._id, payload);
  };

  return (
    <Modal show={!!book} onHide={onClose}>
      <Modal.Header closeButton><Modal.Title>Edit Book</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Title</Form.Label>
            <Form.Control name="title" value={form.title || ""} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Author</Form.Label>
            <Form.Control name="author" value={form.author || ""} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Genre</Form.Label>
            <Form.Control name="genre" value={form.genre || ""} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Price</Form.Label>
            <Form.Control name="price" value={form.price ?? ""} onChange={handleChange} type="number" step="0.01" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Stock</Form.Label>
            <Form.Control name="stock" value={form.stock ?? 0} onChange={handleChange} type="number" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Published Year</Form.Label>
            <Form.Control name="publishedYear" value={form.publishedYear ?? ""} onChange={handleChange} type="number" />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="primary" onClick={submit}>Save changes</Button>
      </Modal.Footer>
    </Modal>
  );
}
