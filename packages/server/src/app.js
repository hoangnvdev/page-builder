import express from 'express';
import cors from 'cors';
import templatesRouter from './routes/templates.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/templates', templatesRouter);

export default app;
