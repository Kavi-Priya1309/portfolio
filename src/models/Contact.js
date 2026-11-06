import mongoose from 'mongoose';

/**
 * Contact Message Schema
 * Represents visitor inquiries sent through the Midnight Atelier contact form.
 */
const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name.'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters.'],
    },
    email: {
      type: String,
      required: [true, 'Please provide your email address.'],
      trim: true,
      lowercase: true,
      maxlength: [255, 'Email cannot exceed 255 characters.'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Please provide a valid email address.'],
    },
    subject: {
      type: String,
      required: [true, 'Please provide a subject.'],
      trim: true,
      maxlength: [200, 'Subject cannot exceed 200 characters.'],
    },
    message: {
      type: String,
      required: [true, 'Please provide a message.'],
      trim: true,
      maxlength: [5000, 'Message cannot exceed 5000 characters.'],
    },
    status: {
      type: String,
      enum: {
        values: ['unread', 'read'],
        message: '{VALUE} is not a valid message status.',
      },
      default: 'unread',
    },
    emailStatus: {
      type: String,
      enum: {
        values: ['pending', 'sent', 'failed'],
        message: '{VALUE} is not a valid email status.',
      },
      default: 'pending',
    },
    emailSentAt: {
      type: Date,
      default: null,
    },
    emailError: {
      type: String,
      default: null,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent recompilation of the model during Next.js hot module reloads
const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);

export default Contact;

