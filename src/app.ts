import express from 'express';
import userRouter from './presentation/api/v1/user/user.routes';

const app = express();

app.use(express.json());

app.use('/user',userRouter);

export default app;