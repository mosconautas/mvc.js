import { badRequest } from "@mosconautas/router";
import { PropertyException, ValidationException } from "@mosconautas/validation";
import { ValidationMock } from "@mosconautas/validation/mocks";
import { ControllerMock, makeRequest } from "../../mocks";
import { ValidationController } from "../../src";

describe(ValidationController.name, () => {
    let validationMock: ValidationMock;
    let controllerMock: ControllerMock;
    let sut: ValidationController;

    beforeEach(() => {
        validationMock = new ValidationMock();
        controllerMock = new ControllerMock();
        sut = new ValidationController(controllerMock, validationMock);
    });

    it("Should call controller with request if validation succeeds", async () => {
        const requestMock = makeRequest();

        await sut.handle(requestMock);

        controllerMock.assert(requestMock);
    });

    it("Should throw `InvalidParamError` if validation fails", async () => {
        const requestMock = makeRequest();
        const invalidValueMock = new ValidationException([new PropertyException("", "")]);
        const values = {
            headers: Object.fromEntries(requestMock.headers),
            params: requestMock.params,
            query: requestMock.query,
            body: requestMock.body,
        };

        validationMock.mockValue(invalidValueMock);

        const httpResponse = await sut.handle(requestMock);

        expect(httpResponse).toEqual(badRequest(invalidValueMock));
    });

    it("Should call `validation.validate` with request values", async () => {
        const requestMock = makeRequest();

        await sut.handle(requestMock);

        validationMock.assert({
            headers: Object.fromEntries(requestMock.headers),
            params: requestMock.params,
            query: requestMock.query,
            body: requestMock.body,
        });
    });
});
