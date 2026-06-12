import type { NextFunction, Request, Response } from "express";
import { describe, expect, test, vi } from "vitest";
import { wrapAsync } from "./asyncHandler.js";

const flush = () => new Promise((resolve) => setImmediate(resolve));

describe("wrapAsync", () => {
	test("forwards a rejecting async handler to next()", async () => {
		const error = new Error("boom");
		const handler = async () => {
			throw error;
		};
		const next = vi.fn() as unknown as NextFunction;

		wrapAsync(handler)({} as Request, {} as Response, next);
		await flush();

		expect(next).toHaveBeenCalledWith(error);
	});

	test("does not call next() when the handler resolves", async () => {
		const res = { sent: false } as unknown as Response & { sent: boolean };
		const handler = async (_req: Request, response: typeof res) => {
			response.sent = true;
		};
		const next = vi.fn() as unknown as NextFunction;

		wrapAsync(handler as never)({} as Request, res, next);
		await flush();

		expect(res.sent).toBe(true);
		expect(next).not.toHaveBeenCalled();
	});
});
