export const notFound = (req, res) => res.status(404).json({ message: `Not found: ${req.originalUrl}` });

export const errorHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Something went wrong on the server.' : err.message });
};
