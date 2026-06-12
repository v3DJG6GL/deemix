import { GWAPIError } from "../errors.js";

describe("GWAPIError", () => {
	test("preserves the underlying error message", () => {
		const error = new GWAPIError('{"DATA_ERROR":"invalid id"}');
		expect(error.message).toBe('{"DATA_ERROR":"invalid id"}');
		expect(error.name).toBe("GWAPIError");
	});

	test("falls back to a default message when none is provided", () => {
		const error = new GWAPIError("");
		expect(error.message).toBe("Track unavailable on Deezer");
	});
});
