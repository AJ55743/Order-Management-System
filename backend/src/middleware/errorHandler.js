const { sendError } = require('./responseFormatter');
const { ValidationError, ForeignKeyConstraintError } = require('sequelize');
const errorHandler = (err, req, res, next) => {
  console.error(`[ErrorHandler] ${req.method} ${req.path} →`, err);
  if (err instanceof ForeignKeyConstraintError) {
    return sendError(res, 'Referenced resource does not exist', 404);
  }
  if (err instanceof ValidationError) {
    const errorMessages = err.errors.map(e => e.message);
    return sendError(res, 'Data validation failed', 400, errorMessages);
  }
  if (err.isOperational) {
    return sendError(res, err.message, err.statusCode || 400);
  }
  return sendError(res, 'Internal Server Error', 500);
};
class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}
module.exports = { errorHandler, AppError };
