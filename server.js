const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const cors=require('cors')

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors())

const garageRoutes = require('./routes/garageRoutes');
app.use('/api/garage', garageRoutes);


app.use('/api/auth', authRoutes);

const bookingRoutes = require('./routes/bookingRoutes');
app.use('/api/bookings', bookingRoutes);

const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);
mongoose.connect(process.env.MONGO_URI)
  .then(() => {

    console.log("MongoDB Connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch(err => console.log(err));
