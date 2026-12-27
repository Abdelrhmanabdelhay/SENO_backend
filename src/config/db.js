import mongoose from 'mongoose';

// Connect to MongoDB. "async/await" waits for the connection to finish.
const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected');
};

export default connectDB;
