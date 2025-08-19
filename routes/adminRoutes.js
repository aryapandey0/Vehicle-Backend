const express = require('express');
const { getAllBookings, updateBookingStatus } = require('../controllers/AdminController');
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router();

router.get('/bookings', authMiddleware, adminMiddleware, getAllBookings);
router.patch('/bookings/:id', authMiddleware, adminMiddleware, updateBookingStatus);

module.exports = router;
