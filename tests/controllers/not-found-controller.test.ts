import { NotFoundException } from "@mosconautas/error";
import { HttpStatusCode } from "@mosconautas/http";
import { NotFoundController } from "../../src";

describe(NotFoundController.name, () => {
	let sut: NotFoundController;

	beforeEach(() => {
		sut = new NotFoundController();
	});

	it("Should return pong", async () => {
		await expect(sut.handle()).resolves.toEqual({
			body: new NotFoundException(),
			statusCode: HttpStatusCode.NotFound,
		});
	});
});
