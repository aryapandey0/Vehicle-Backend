const Booking = require('../model/Booking');

exports.createBooking = async (req, res) => {
  if (req.user.role !== 'CLIENT') return res.status(403).json({ error: 'Only CLIENTs can book services' });

  try {
    const { garageId, serviceType, preferredDate } = req.body;

    const booking = await Booking.create({
      client: req.user.userId,
      garage: garageId,
      serviceType,
      preferredDate
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ client: req.user.userId }).populate('garage', 'name address');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBookings=async(req,res)=>{
   try {
    const bookings = await Booking.find().populate('garage', 'name address');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

exports.updateBookingStatus = async (req, res) => {
  const bookingId = req.params.id;
  const { status } = req.body;

  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(updatedBooking);
  } catch (error) {
    console.error("Error updating booking:", error);
    res.status(500).json({ message: "Internal server error" });
  }}