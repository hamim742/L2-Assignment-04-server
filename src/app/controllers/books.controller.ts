import express, { Request, Response } from 'express';

import { data } from 'react-router-dom';
import { Book } from '../model/book.model';

export const bookRouter = express.Router();

//create new book
bookRouter.post('/create-book', async (req: Request, res: Response) => {
  try {
    const body = req.body;
    console.log(body);
    const book = await Book.create(body);
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Validation failed',
      success: false,
      error: error,
    });
  }
});

//get all books
bookRouter.get('/books', async (req: Request, res: Response) => {
  const { filter, sort, limit } = req.query;
  let books = [];
  if (!filter) {
    books = await Book.find()
      .sort({ createdAt: sort === 'asc' ? 1 : -1 })
      .limit(parseInt(limit as string));
  } else {
    books = await Book.find({ genre: filter })
      .sort({
        createdAt: sort === 'asc' ? 1 : -1,
      })
      .limit(parseInt(limit as string));
  }
  res.status(201).json({
    success: true,
    message: 'Books retrieved successfully',
    data: books,
  });
});

//get book by id
bookRouter.get('/books/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const book = await Book.findById(id);
  res.status(201).json({
    success: true,
    message: 'Book retrieved successfully',
    data: book,
  });
});

//update book by id
bookRouter.patch('/edit-book/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  const body = req.body;
  console.log(body, id);
  const av= await Book.availableQuntity(body.copies);
  body.available = av;
  const updateBook = await Book.findByIdAndUpdate(id, body, { new: true });
  res.status(201).json({
    success: true,
    message: 'Book updated successfully',
    data: updateBook,
  });
});

//delete book by id
bookRouter.delete('/delete-book/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  await Book.findByIdAndDelete(id);
  res.status(201).json({
    success: true,
    message: 'Book deleted successfully',
    data: null,
  });
});
