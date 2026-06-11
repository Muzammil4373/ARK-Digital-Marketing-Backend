const express = require('express');
const { body } = require('express-validator');
const { submitContact, getAllContacts } = require('../controllers/contact.controller');

const router = express.Router();

const contactValidation = [
  body('fullName').trim().isLength({ min: 2 }).withMessage('Full name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('phone').trim().isLength({ min: 6 }).withMessage('Please enter a valid phone number'),
  body('serviceRequired').notEmpty().withMessage('Please select a service'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
];

router.post('/', contactValidation, submitContact);
router.get('/', getAllContacts); // Admin endpoint

module.exports = router;
