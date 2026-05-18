import express from 'express';
import cookieParser from 'cookie-parser';

import { PORT } from './config/env.js'; 
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';   
import subscriptionRouter from './routes/subscription.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import workflowRouter from './routes/workflow.routes.js';

const app = express();

let count = 0;

app.use(express.json()); // handle JSON request bodies
app.use(express.urlencoded({ extended: true })); // handle URL-encoded request bodies
app.use(cookieParser()); // handle cookies
app.use(arcjetMiddleware); // Apply Arcjet middleware for rate limiting and bot detection

app.use('/api/v1/users', userRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use('/api/v1/workflows', workflowRouter);

app.use(errorMiddleware);

app.get('/', (req, res) => {
  res.send('Welcome to the Subscription Tracker API!');
});

app.listen(PORT, async() => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await connectToDatabase();
});
export default app;