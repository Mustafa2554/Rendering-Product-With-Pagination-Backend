import express from 'express';
import dotenv from 'dotenv';
import connectDB from './Utils/db.js';
import productRoutes from './routes/productRoutes.js';
import cors from 'cors'

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

const allowedOrigins = process.env.CLIENT_URL
    .split(',')
    .map(url => url.trim());

app.use(cors({
    origin: allowedOrigins
}));

// Routes
app.use('/api', productRoutes);

app.get('/', (req, res) => {
  res.send('Products API is running with ES6 Modules...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
