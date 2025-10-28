// backend/routes/books.js
import express from "express";
import { body, validationResult } from "express-validator";
import Book from "../models/Book.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = express.Router();

/**
 * POST /api/books
 * Create a book
 */
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("author").trim().notEmpty().withMessage("Author is required"),
    body("genre").trim().notEmpty().withMessage("Genre is required"),
    body("price")
      .notEmpty()
      .withMessage("Price is required")
      .isFloat({ min: 0 })
      .withMessage("Price must be a non-negative number"),
    body("stock")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Stock must be a non-negative integer"),
    body("publishedYear")
      .optional()
      .isInt({ min: 0, max: new Date().getFullYear() })
      .withMessage("Published year must be a valid year")
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }
      const { title, author, genre, price, stock = 0, publishedYear } = req.body;
      const book = new Book({ title, author, genre, price, stock, publishedYear });
      await book.save();
      res.status(201).json({ success: true, data: book });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * GET /api/books
 * Get all books, sorted by createdAt desc
 */
router.get("/", async (req, res, next) => {
  try {
    // optional: support query params for search/filter
    const { q, genre, author } = req.query;
    const filter = {};
    if (genre) filter.genre = genre;
    if (author) filter.author = author;
    if (q) {
      const regex = new RegExp(q, "i");
      filter.$or = [{ title: regex }, { author: regex }, { genre: regex }];
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: books });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/books/:id
 * Update book
 */
router.put(
  "/:id",
  validateObjectId,
  [
    body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
    body("author").optional().trim().notEmpty().withMessage("Author cannot be empty"),
    body("genre").optional().trim().notEmpty().withMessage("Genre cannot be empty"),
    body("price").optional().isFloat({ min: 0 }).withMessage("Price must be non-negative"),
    body("stock").optional().isInt({ min: 0 }).withMessage("Stock must be a non-negative integer"),
    body("publishedYear")
      .optional()
      .isInt({ min: 0, max: new Date().getFullYear() })
      .withMessage("Published year must be valid")
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const updates = req.body;
      const book = await Book.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

      if (!book) return res.status(404).json({ success: false, message: "Book not found" });

      res.json({ success: true, data: book });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * DELETE /api/books/:id
 */
router.delete("/:id", validateObjectId, async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    res.json({ success: true, message: "Book deleted", data: book });
  } catch (err) {
    next(err);
  }
});

export default router;
