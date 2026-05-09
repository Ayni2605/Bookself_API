import express from 'express';
import {
  createBooks,
  getAllBooks,
  getBookById,
  editBookById,
  deleteBookById,
} from './handler.js';
const router = express.Router();
router.post('/books', createBooks);
router.get('/books', getAllBooks);
router.get('/books/:id', getBookById);
router.put('/books/:id', editBookById);
router.delete('/books/:id', deleteBookById);
export default router;