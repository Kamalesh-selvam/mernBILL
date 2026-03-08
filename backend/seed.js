// Seed script to create demo user account
const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
require('dotenv').config();

const { User } = require('./models/index');

async function seedDatabase() {
  try {
    // Connect to MongoDB with timeout
    console.log('Connecting to MongoDB...');
    console.log('MongoDB URI:', process.env.MONGO_URI);
    
    const connectPromise = mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 5000,
    });

    await Promise.race([
      connectPromise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('MongoDB connection timeout')), 10000)
      )
    ]);
    
    console.log('✓ Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('✓ Admin user already exists');
      process.exit(0);
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash('password123', salt);

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    await adminUser.save();
    console.log('✓ Admin user created successfully');
    console.log('  Email: admin@example.com');
    console.log('  Password: password123');
    console.log('  Role: admin');

    // Create staff user
    const staffUser = new User({
      name: 'Staff User',
      email: 'staff@example.com',
      password: hashedPassword,
      role: 'staff',
    });

    await staffUser.save();
    console.log('✓ Staff user created successfully');
    console.log('  Email: staff@example.com');
    console.log('  Password: password123');
    console.log('  Role: staff');

    console.log('\n✓ Database seeding completed!');
    console.log('\nDemo Accounts Created:');
    console.log('─────────────────────');
    console.log('Admin:');
    console.log('  Email: admin@example.com');
    console.log('  Password: password123');
    console.log('\nStaff:');
    console.log('  Email: staff@example.com');
    console.log('  Password: password123');

    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
