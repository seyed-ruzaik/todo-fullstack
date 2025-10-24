// error.js — Purpose: Centralized error handling.
// Why: Ensures consistent error responses and avoids leaking stack traces in prod.

export default function errorHandler(err, req, res, next) {
    console.error(err);
    const status = res.statusCode !== 200 ? res.statusCode : 500;
    res.status(status).json({
        message: err.message || "Internal Server Error"
    });
}
