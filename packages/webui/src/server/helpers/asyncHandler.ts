import type { NextFunction, Request, RequestHandler, Response } from "express";

/**
 * Wraps an (async) Express handler so that a rejected promise is forwarded to
 * Express' error pipeline via `next(err)` instead of bubbling up as an
 * `unhandledRejection`. Express 4 does not await route handlers, so without this
 * any handler that rejects (e.g. a Deezer GW error) would otherwise crash the
 * whole process. Handlers that resolve normally are unaffected.
 */
export function wrapAsync(handler: RequestHandler): RequestHandler {
	return (req: Request, res: Response, next: NextFunction) => {
		Promise.resolve(handler(req, res, next)).catch(next);
	};
}
