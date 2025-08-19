const express = require('express');
const { createGarage, getMyGarage, getAllGarages } = require('../controllers/garageController');
const authMiddleware = require('../middlewares/authMiddleware');
const { getMyBookings } = require('../controllers/garageController');



const router = express.Router();

router.post('/', authMiddleware, createGarage);
router.get('/all', authMiddleware, getAllGarages);
router.get('/me', authMiddleware, getMyGarage);
router.get('/bookings', authMiddleware, getMyBookings);
module.exports = router;
