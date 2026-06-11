const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    companyName: {
      type: String,
      trim: true,
      default: '',
    },
    serviceRequired: {
      type: String,
      required: [true, 'Service selection is required'],
      enum: [
        'Custom Website Development',
        'Mobile Application Development',
        'ERP System Development',
        'Billing & Inventory Management',
        'CRM Solutions',
        'E-commerce Development',
        'API Development & Integration',
        'Cloud Hosting & Server Management',
        'Website Maintenance & Support',
        'Database Design & Management',
        'Custom Software Development',
        'Business Process Automation',
        'Other / Not Sure Yet',
      ],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      minlength: [10, 'Message must be at least 10 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'in-progress', 'resolved'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Contact', contactSchema);
