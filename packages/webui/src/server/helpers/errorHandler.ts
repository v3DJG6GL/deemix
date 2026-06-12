import type { ErrorRequestHandler } from "express";
import { logger } from "./logger.js";

/**
 * Terminal Express error-handling middleware (must be registered after all
 * routes). Catches errors forwarded by `wrapAsync` / `next(err)`, logs them, and
 * returns a JSON 500 instead of letting the rejection escape and crash the
 * process. The 4-argument signature is required for Express to treat it as an
 * error handler.
 */
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
	logger.error(`${req.method} ${req.originalUrl} :: ${err?.stack ?? err}`);

	if (res.headersSent) {
		next(err);
		return;
	}

	res.status(500).send({
		error: true,
		message: err?.message ?? "Internal Server Error",
	});
};
