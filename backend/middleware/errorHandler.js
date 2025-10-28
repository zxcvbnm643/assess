// backend/middleware/errorHandler.js
export function errorHandler(err, req, res, next) {
  console.error(err); // helpful server-side; avoid leaking internals to client
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ success: false, message });
}
