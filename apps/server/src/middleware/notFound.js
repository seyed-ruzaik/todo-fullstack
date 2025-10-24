// notFound.js — Purpose: 404 handler for unknown routes.
export default function notFound(req, res, next) {
    res.status(404).json({ message: "Route not found" });
}
