import { HttpStatusCode } from "@mosconautas/http";
import { PingController } from "../../src";

describe(PingController.name, () => {
	let sut: PingController;

	beforeEach(() => {
		sut = new PingController();
	});

	it("Should return pong", async () => {
		await expect(sut.handle()).resolves.toEqual({
			body: "pong",
			statusCode: HttpStatusCode.Ok,
		});
	});
});
