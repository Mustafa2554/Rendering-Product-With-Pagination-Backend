import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config()

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        console.log('Mongo URI Type:', typeof uri);
        
        await mongoose.connect(uri);
        console.log('MongoDB Connected Successfully');

    } catch (error) {
        console.log('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
