function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.originalUrl,
    method: req.method,
  });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error('[error]', {
      message: err.message,
      status,
      path: req.originalUrl,
      method: req.method,
    });
  }

  let userMessage = 'Something went wrong. Please try again.';

  if (status === 400) userMessage = err.message || 'Invalid request.';
  else if (status === 404) userMessage = 'Resource not found.';
  else if (status === 429) userMessage = 'Too many requests. Please wait a moment and try again.';
  else if (status === 503) userMessage = 'AI service is temporarily busy. Please try again shortly.';

  res.status(status).json({
    error: userMessage,
    ...(process.env.NODE_ENV === 'development' && status >= 500
      ? { debug: err.message }
      : {}),
  });
}

module.exports = { notFoundHandler, errorHandler };