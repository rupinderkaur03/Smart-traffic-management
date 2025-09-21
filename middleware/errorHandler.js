// centralized error handler
function errorHandler(err, req, res, next){
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
    errors: err.errors || undefined,
  });
}

module.exports = { errorHandler };