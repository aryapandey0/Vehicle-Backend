const express = require('express');
const { createGarage, getMyGarage, getAllGarages } = require('../controllers/GGarageController');
const authMiddleware = require('../middlewares/authMiddleware');
const { getMyBookings } = require('../controllers/GGarageController');



const router = express.Router();

router.post('/', authMiddleware, createGarage);
router.get('/all', authMiddleware, getAllGarages);
router.get('/me', authMiddleware, getMyGarage);
router.get('/bookings', authMiddleware, getMyBookings);
module.exports = router;
