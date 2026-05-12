const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    destinationName: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    travelDate: {
      type: Date,
      required: [true, 'Travel date is required'],
    },
    numberOfTravelers: {
      type: Number,
      required: [true, 'Number of travelers is required'],
      min: [1, 'At least 1 traveler required'],
    },
    packageType: {
      type: String,
      required: [true, 'Package type is required'],
      enum: {
        values: ['Silver', 'Gold', 'Platinum'],
        message: 'Package type must be Silver, Gold, or Platinum',
      },
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    bookingStatus: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'Confirmed', 'Cancelled'],
    },
    contactAddress: {
      type: String,
      required: [true, 'Contact address is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
