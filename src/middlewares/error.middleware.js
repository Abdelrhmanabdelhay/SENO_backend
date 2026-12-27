export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

// Express knows this is an error handler because it has 4 parameters
export const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.name === 'ValidationError' || err.name === 'CastError' || err.name === 'MulterError') status = 400;
  if (err.code === 11000) {
    status = 409;
    message = 'Email already registered';
  }
  if (status === 500) {
    console.error(err);
    message = 'Server error';
  }
  res.status(status).json({ message });
};
