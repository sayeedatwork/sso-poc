const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || "Internal server error";
  const timestamp = new Date().toISOString();

  if (statusCode === 401) {
    console.warn(
      `[UNAUTHORIZED] ${req.method} ${req.originalUrl} ${req.headers.authorization ? "token present" : "no token"} ${timestamp}`,
    );
  } else {
    console.error(
      `[ERROR] ${req.method} ${req.originalUrl} ${timestamp}`,
      err.message,
    );
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorHandler;
