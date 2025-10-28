// frontend/src/App.js
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button, InputGroup, FormControl } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import api from "./api/axiosConfig";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import EditBookModal from "./components/EditBookModal";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [search, setSearch] = useState("");

  async function fetchBooks() {
    try {
      setLoading(true);
      const res = await api.get("/", { params: search ? { q: search } : {} });
      if (res.data.success) setBooks(res.data.data);
      else toast.error("Failed to fetch books");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
    // eslint-disable-next-line
  }, []);

  const addBook = async (bookData) => {
    try {
      const res = await api.post("/", bookData);
      if (res.data.success) {
        setBooks(prev => [res.data.data, ...prev]);
        toast.success("Book added");
      }
    } catch (err) {
      const msg = err?.response?.data?.errors ? err.response.data.errors.map(e => e.msg).join(", ") : err?.response?.data?.message || "Failed to add";
      toast.error(msg);
    }
  };

  const updateBook = async (id, updates) => {
    try {
      const res = await api.put(`/${id}`, updates);
      if (res.data.success) {
        setBooks(prev => prev.map(b => (b._id === id ? res.data.data : b)));
        setEditingBook(null);
        toast.success("Book updated");
      }
    } catch (err) {
      const msg = err?.response?.data?.errors ? err.response.data.errors.map(e => e.msg).join(", ") : err?.response?.data?.message || "Failed to update";
      toast.error(msg);
    }
  };

  const deleteBook = async (id) => {
    try {
      const res = await api.delete(`/${id}`);
      if (res.data.success) {
        setBooks(prev => prev.filter(b => b._id !== id));
        toast.success("Book deleted");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete");
    }
  };

  const onSearch = async () => {
    try {
      setLoading(true);
      const res = await api.get("/", { params: search ? { q: search } : {} });
      if (res.data.success) setBooks(res.data.data);
      else toast.error("Search failed");
    } catch (err) {
      toast.error("Search error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <ToastContainer position="top-right" autoClose={2500} />
      <Row className="mb-3">
        <Col><h2>Book Inventory</h2></Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <AddBookForm onAdd={addBook} />
        </Col>
        <Col md={6}>
          <InputGroup>
            <FormControl placeholder="Search by title/author/genre" value={search} onChange={(e) => setSearch(e.target.value)} />
            <Button variant="outline-secondary" onClick={onSearch}>Search</Button>
            <Button variant="outline-secondary" onClick={() => { setSearch(""); fetchBooks(); }}>Clear</Button>
          </InputGroup>

          <div className="mt-3">
            <strong>Total:</strong> {books.length} &nbsp;|&nbsp; <strong>Out of stock:</strong> {books.filter(b => b.stock === 0).length}
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <BookList
            books={books}
            loading={loading}
            onEdit={(book) => setEditingBook(book)}
            onDelete={deleteBook}
          />
        </Col>
      </Row>

      {editingBook && (
        <EditBookModal
          book={editingBook}
          onClose={() => setEditingBook(null)}
          onSave={updateBook}
        />
      )}
    </Container>
  );
}

export default App;
