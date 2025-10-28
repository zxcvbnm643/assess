// frontend/src/components/BookList.jsx
import React, { useState } from "react";
import { Table, Button, Spinner } from "react-bootstrap";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function BookList({ books, loading, onEdit, onDelete }) {
  const [toDelete, setToDelete] = useState(null);

  if (loading) return <div className="text-center py-4"><Spinner animation="border" /></div>;
  if (!books.length) return <div>No books yet.</div>;

  return (
    <>
      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>Title</th><th>Author</th><th>Genre</th><th>Price</th><th>Stock</th><th>Published</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.price.toFixed(2)}</td>
              <td>{b.stock}</td>
              <td>{b.publishedYear || "-"}</td>
              <td>
                <Button size="sm" variant="secondary" onClick={() => onEdit(b)}>Edit</Button>{' '}
                <Button size="sm" variant="danger" onClick={() => setToDelete(b)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {toDelete && (
        <DeleteConfirmModal
          show={!!toDelete}
          book={toDelete}
          onHide={() => setToDelete(null)}
          onConfirm={async () => {
            await onDelete(toDelete._id);
            setToDelete(null);
          }}
        />
      )}
    </>
  );
}
