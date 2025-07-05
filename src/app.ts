import express, { Application, Request, Response } from 'express';
import { bookRouter } from './app/controllers/books.controller';
import { borrowRouter } from './app/controllers/borrow.controller';
import cors from 'cors';

export const app: Application = express();

app.use(express.json());

app.use(
  cors({
    origin: ['http://localhost:5173','https://library-management-client-pink.vercel.app'],
  })
);

//book router
app.use('/api/', bookRouter);

//borrow router
app.use('/api/', borrowRouter);

//running the server
app.get('/', (req: Request, res: Response) => {
  res.send('Library Management Server is running!');
});
