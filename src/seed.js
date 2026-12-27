import 'dotenv/config';
import dns from 'node:dns';
import mongoose from 'mongoose';
import cloudinary from './config/cloudinary.js';
import connectDB from './config/db.js';
import User from './models/user.model.js';
import Product from './models/product.model.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);

// Test accounts only: use these for practice, not on a live site
// imageSource can be a web link or a file on your computer,
// for example: './images/laptop.jpg'
const users = [
  { name: 'Admin', email: 'admin@test.com', password: '123456', role: 'admin' },
  { name: 'Ali', email: 'ali@test.com', password: '123456', role: 'user' },
];

const products = [
  { name: 'Laptop', description: '15 inch laptop', price: 500, stock: 10, imageSource: 'https://placehold.co/600x400/png?text=Laptop' },
  { name: 'Phone', description: 'Android phone', price: 250, stock: 20, imageSource: 'https://placehold.co/600x400/png?text=Phone' },
  { name: 'Headphones', description: 'Wireless headphones', price: 40, stock: 50, imageSource: 'https://placehold.co/600x400/png?text=Headphones' },
  { name: 'Keyboard', description: 'Mechanical keyboard', price: 35, stock: 30, imageSource: 'https://placehold.co/600x400/png?text=Keyboard' },
  { name: 'Mouse', description: 'Wireless mouse', price: 15, stock: 40, imageSource: 'https://placehold.co/600x400/png?text=Mouse' },
];

try {
  await connectDB();

  // Only add what is missing, so running it twice makes no duplicates
  for (const data of users) {
    if (await User.exists({ email: data.email })) {
      console.log(`Skipped user: ${data.email}`);
    } else {
      await User.create(data); // create() hashes the password
      console.log(`Added user: ${data.email}`);
    }
  }

  for (const { imageSource, ...data } of products) {
    const product = (await Product.findOne({ name: data.name })) || new Product(data);

    if (product.image?.url) {
      console.log(`Skipped product: ${data.name}`);
      continue;
    }

    const result = await cloudinary.uploader.upload(imageSource, { folder: 'products' });
    product.image = { url: result.secure_url, publicId: result.public_id };
    const isNew = product.isNew;
    await product.save();
    console.log(`${isNew ? 'Added product' : 'Added image to'}: ${data.name}`);
  }
} catch (error) {
  // Cloudinary errors can be nested inside "error"
  console.error('Seed failed:', error.message || error.error?.message || error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}