import React, { useReducer, useState } from 'react';
import BookingForm from './components/BookingForm';
import ConfirmedBooking from './components/ComfirmedBooking';


const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
    default:
      return state;
  }
};

const initializeTimes = () => ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

export default function App() {
  const [availableTimes, dispatch] = useReducer(bookingReducer, [], initializeTimes);
  const [confirmed, setConfirmed] = useState(false);

  const submitForm = (formData) => {
    console.log('Booking submitted:', formData);
    setConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800">Little Lemon</h1>
        <p className="text-gray-600">Chicago</p>
      </div>

      {!confirmed ? (
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          onSubmit={submitForm}
        />
      ) : (
        <ConfirmedBooking />
      )}
    </div>
  );
}