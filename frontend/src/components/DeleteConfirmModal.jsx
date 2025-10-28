// frontend/src/components/DeleteConfirmModal.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function DeleteConfirmModal({ show, book, onHide, onConfirm }) {
  if (!book) return null;
  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton><Modal.Title>Confirm Delete</Modal.Title></Modal.Header>
      <Modal.Body>Are you sure you want to delete <strong>{book.title}</strong> by {book.author}?</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>Delete</Button>
      </Modal.Footer>
    </Modal>
  );
}
