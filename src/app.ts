import express, { Application, Request, Response } from 'express';
import { bookRouter } from './app/controllers/books.controller';
import { borrowRouter } from './app/controllers/borrow.controller';

export const app: Application = express();

app.use(express.json());

//book router
app.use('/api/', bookRouter);

//borrow router
app.use('/api/', borrowRouter);

//running the server
app.get('/', (req: Request, res: Response) => {
  res.send('Library Management Server is running!');
});
