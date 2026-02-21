import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const ollama = axios.create({
    baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434/api',
});

export default ollama;
