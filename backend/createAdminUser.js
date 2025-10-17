import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';   
import connectDB from './config/db.js';

const createAdmin = async () => {
  await connectDB();

  const existingAdmin = await User.findOne({ email: 'admin@mckvie.edu' });
  if (existingAdmin) {
    console.log('Admin user already exists');
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: '123456',
    role: 'admin',
  });

  console.log('Admin user created:', admin.email);
  process.exit(0);
};

createAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
