import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/chat', chatRoutes);

// Root endpoint for health check
app.get('/', (req, res) => {
    res.json({ message: "Lumid AI Backend is running" });
});

app.listen(PORT, () => {
    console.log(`Lumid AI Backend running on port ${PORT}`);
    // Keep alive interval to prevent clean exits in some environments
    setInterval(() => {}, 1000 * 60 * 60);
});
