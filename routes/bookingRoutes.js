const express = require('express');
const { createBooking, getMyBookings, getAllBookings, updateBookingStatus } = require('../controllers/BookingController');
const authMiddleware = require('../middlewares/authMiddleware')

const router = express.Router();

router.post('/', authMiddleware, createBooking);
router.get('/me', authMiddleware, getMyBookings);
router.get('/', authMiddleware, getAllBookings);
router.patch('/:id', authMiddleware, updateBookingStatus);

module.exports = router;
