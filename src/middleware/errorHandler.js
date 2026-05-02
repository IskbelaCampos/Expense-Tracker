const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error.";
  const payload = { message };

  if (Array.isArray(err.invalidFields) && err.invalidFields.length > 0) {
    payload.invalidFields = err.invalidFields;
  }

  return res.status(statusCode).json(payload);
};

module.exports = errorHandler;
