const ConfirmedBooking = () => {
  return (
    <div className="max-w-md mx-auto p-8 text-center">
      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
        <span className="text-white text-3xl">✓</span>
      </div>
      <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
      <p className="text-gray-600">Your reservation has been received.</p>
    </div>
  );
};

export default ConfirmedBooking;