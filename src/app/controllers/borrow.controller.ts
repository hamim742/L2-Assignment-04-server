import { BookStatic } from './../interfaces/book.interface';
import express, { Request, Response } from 'express';
import { Book } from '../model/book.model';
import { Borrow } from '../model/borrow.model';

export const borrowRouter = express.Router();

//create new borrow
borrowRouter.post('/borrow/:bookId', async (req: Request, res: Response) => {
  const { quantity, dueDate } = req.body;
  console.log(`first ${quantity} ${dueDate}`);
  const { bookId } = req.params;
  const findBook = await Book.findById(bookId);
  const copies = findBook?.copies || 0;
  const availableCopies = copies - quantity;

  if (availableCopies < 0) {
    res.status(404).json({
      success: false,
      message: 'Not enough copies available',
    });
    return;
  }
  const av = await Book.availableQuntity(availableCopies);
  await Book.findByIdAndUpdate(
    bookId,
    { copies: availableCopies, available: av },
    { new: true }
  );

  const borrow = await Borrow.create({ book:bookId, quantity, dueDate });
  res.status(201).json({
    success: true,
    message: 'Book borrowed successfully',
    data: borrow,
  });
});

//Borrowed Books Summary (Using Aggregation)
borrowRouter.get('/borrow-summary', async (req: Request, res: Response) => {
  const borrow = await Borrow.aggregate([
    {
      $group: {
        _id: '$book',
        totalQuantity: {
          $sum: '$quantity',
        },
      },
    },
    {
      $lookup: {
        from: 'books',
        localField: '_id',
        foreignField: '_id',
        as: 'book',
      },
    },
    {
      $unwind: '$book',
    },
    {
      $project: {
        _id: 0,
        book: {
          title: '$book.title',
          isbn: '$book.isbn',
        },
        totalQuantity: 1,
      },
    },
  ]);
  res.status(201).json({
    success: true,
    message: 'Borrowed books summary retrieved successfully',
    data: borrow,
  });
});
