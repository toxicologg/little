import React, { useState } from 'react';

const BookingForm = ({ availableTimes, dispatch, onSubmit }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 1,
    occasion: 'Birthday'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'date') {
      dispatch({ type: 'UPDATE_TIMES', date: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-green-800 mb-6">Book a Table</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="res-date" className="block font-semibold mb-1">Date</label>
          <input
            type="date"
            id="res-date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            className="w-full p-2 border-2 rounded"
            required
          />
        </div>

        <div>
          <label htmlFor="res-time" className="block font-semibold mb-1">Time</label>
          <select
            id="res-time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full p-2 border-2 rounded"
            required
          >
            <option value="">Select time</option>
            {availableTimes.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="guests" className="block font-semibold mb-1">Guests</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="10"
            className="w-full p-2 border-2 rounded"
            required
          />
        </div>

        <div>
          <label htmlFor="occasion" className="block font-semibold mb-1">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            className="w-full p-2 border-2 rounded"
          >
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Engagement</option>
            <option>Other</option>
          </select>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-yellow-400 text-gray-800 py-3 rounded font-bold hover:bg-yellow-500"
        >
          Reserve Table
        </button>
      </div>
    </div>
  );
};

export default BookingForm;