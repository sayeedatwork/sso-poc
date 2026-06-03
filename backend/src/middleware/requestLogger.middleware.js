export const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const authHeader = req.headers.authorization || "none";
  const userSub = req.auth?.payload?.sub || "anonymous";
  const logPrefix = req.path === "/api/profile" ? "[LOGIN]" : "[ACCESS]";

  console.log(
    `${logPrefix} ${req.method} ${req.originalUrl} user=${userSub} auth=${authHeader !== "none"} ${timestamp}`,
  );

  next();
};
