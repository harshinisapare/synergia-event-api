const express = require('express');
const app = express();

app.use(express.json());

let bookings = [];


app.get('/api/bookings', (request, response) => {
  response.status(200).json(bookings);
});


app.post('/api/bookings', (request, response) => {
  const newBooking = {
    id: bookings.length + 1, // simple ID generator
    name: request.body.name,
    email: request.body.email,
    event: request.body.event,
    date: request.body.date
  };

  bookings.push(newBooking);

  console.log('New booking added:', newBooking);

  response.status(201).json({
    message: 'Booking created successfully!',
    booking: newBooking
  });
});


app.get('/api/bookings/:id', (request, response) => {
  const bookingId = parseInt(request.params.id); // extract id from URL
  const booking = bookings.find(b => b.id === bookingId); // find booking with same id

  if (!booking) {
    return response.status(404).json({ message: 'Booking not found' });
  }

  response.status(200).json(booking);
});

app.put('/api/bookings/:id', (request, response) => {
  const bookingId = parseInt(request.params.id); // extract id from URL
  const updatedData = request.body; // data to update from Postman

  const bookingIndex = bookings.findIndex(b => b.id === bookingId);

  if (bookingIndex === -1) {
    return response.status(404).json({ message: 'Booking not found' });
  }
  bookings[bookingIndex] = { ...bookings[bookingIndex], ...updatedData };

  response.status(200).json({
    message: 'Booking updated successfully!',
    updatedBooking: bookings[bookingIndex]
  });
});
app.delete('/api/bookings/:id', (request, response) => {
  const bookingId = parseInt(request.params.id); // get ID from URL

  const index = bookings.findIndex(b => b.id === bookingId); // find its index

  if (index === -1) {
    return response.status(404).json({ message: 'Booking not found' });
  }
  const deletedBooking = bookings.splice(index, 1);
    response.status(200).json({
    message: 'Booking deleted successfully!',
    deletedBooking: deletedBooking[0]
  });
});

app.listen(3000, () => {
  console.log('event api started');
});




        