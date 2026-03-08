// MongoDB Schemas

const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

// User Schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      minlength: 2,
      maxlength: 100
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false // Do not return password by default
    },
    role: {
      type: String,
      enum: ['admin', 'staff'],
      default: 'staff'
    }
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function(next) {
  // Only hash if password is new or modified
  if (!this.isModified('password')) {
    return next();
  }

  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Product Schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      minlength: 2,
      maxlength: 200
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      min: 0
    },
    gstPercentage: {
      type: Number,
      required: [true, 'Please provide GST percentage'],
      min: 0,
      max: 100,
      default: 18
    },
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: 0,
      default: 0
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/200?text=No+Image'
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  { timestamps: true }
);

// Sales/Bill Schema
const saleSchema = new mongoose.Schema(
  {
    products: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        productName: String,
        quantity: {
          type: Number,
          required: true,
          min: 1
        },
        price: {
          type: Number,
          required: true
        },
        gstPercentage: {
          type: Number,
          required: true
        },
        subtotal: Number, // price * quantity
        gstAmount: Number, // subtotal * gstPercentage / 100
        total: Number // subtotal + gstAmount
      }
    ],
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    totalGSTAmount: {
      type: Number,
      required: true,
      default: 0
    },
    finalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    saleDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Sale = mongoose.model('Sale', saleSchema);

module.exports = { User, Product, Sale };
