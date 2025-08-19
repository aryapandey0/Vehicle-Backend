const Garage = require('../model/Garage');
const Booking=require("../model/Booking")
exports.createGarage = async (req, res) => {
  if (req.user.role !== 'GARAGE') return res.status(403).json({ error: 'Only garage owners can create' });

  try {
    const garage = await Garage.create({
      user: req.user.userId,
      name: req.body.name,
      address: req.body.address,
      contactNumber: req.body.contactNumber,
      services: req.body.services
    });
    res.status(201).json(garage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyGarage = async (req, res) => {
  try {
    const garage = await Garage.findOne({ user: req.user.userId });
    if (!garage) return res.status(404).json({ error: 'Garage not found' });
    res.json(garage);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyBookings=async(req,res)=>{
  
  try{
    const garage=await Garage.findOne({user: req.user.userId})
     if (!garage) {
      return res.status(404).json({ error: 'Garage not found' });
    }

    const bookings=await Booking.find({garage:garage._id}).populate('client', 'name email');
     res.json(bookings);

  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.getAllGarages = async (req, res) => {
  
  try {
    const garages = await Garage.find();
    res.json(garages);                   
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch garages" });
  }
};
