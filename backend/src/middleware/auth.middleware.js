import { auth } from "express-oauth2-jwt-bearer";

const ENABLE_AUTH = process.env.ENABLE_AUTH === "true";

let checkJwt = (req, res, next) => next();

if (ENABLE_AUTH) {
  const audience = process.env.AUTH0_AUDIENCE;
  const issuerBaseURL = process.env.AUTH0_DOMAIN
    ? `https://${process.env.AUTH0_DOMAIN}`
    : undefined;

  if (!audience || !issuerBaseURL) {
    throw new Error(
      "ENABLE_AUTH=true requires AUTH0_DOMAIN and AUTH0_AUDIENCE in environment variables",
    );
  }

  checkJwt = auth({
    audience,
    issuerBaseURL,
  });
}

export const requireAuth = (req, res, next) => {
  if (!ENABLE_AUTH) {
    console.log(
      `[AUTH][MOCK] ${req.method} ${req.originalUrl} anonymous access granted`,
    );
    return next();
  }

  return checkJwt(req, res, next);
};
