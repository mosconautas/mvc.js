import { DomainException } from "@mosconautas/error";
import type { ILogger } from "@mosconautas/logger";
import { LoggerErrorMock, LoggerWarningMock } from "@mosconautas/logger/mocks";
import { badRequest, noContent, serverError } from "@mosconautas/router";
import { combine } from "@mosconautas/test";
import { ControllerMock, makeRequest } from "../../mocks";
import { ErrorController } from "../../src";

describe(ErrorController.name, () => {
    let loggerWarningMock: LoggerWarningMock;
    let loggerErrorMock: LoggerErrorMock;
    let controllerMock: ControllerMock;
    let sut: ErrorController;

    beforeEach(() => {
        loggerWarningMock = new LoggerWarningMock();
        loggerErrorMock = new LoggerErrorMock();
        controllerMock = new ControllerMock();
        sut = new ErrorController(
            controllerMock,
            combine<ILogger>({
                error: loggerErrorMock,
                warn: loggerWarningMock,
            })
        );
    });

    it("Should return the same result of the controller", async () => {
        const httpResponseMock = noContent();

        controllerMock.mockValueOnce(httpResponseMock);

        expect(await sut.handle(makeRequest())).toEqual(httpResponseMock);
    });

    it("Should call the controller with the correct request", async () => {
        const requestMock = makeRequest();

        await sut.handle(requestMock);

        expect(controllerMock.handle).toHaveBeenCalledWith(requestMock);
    });

    it("Should call the `LoggerError.error` with the correct error", async () => {
        const errorMock = new Error();
        const responseMock = serverError(errorMock);

        controllerMock.mockValueOnce(responseMock);

        await sut.handle(makeRequest());

        loggerErrorMock.assert(responseMock.body);
    });

    it("Should return 400 if the controller throws a `DomainException`", async () => {
        const errorMock = new DomainException("any_message");

        controllerMock.mockErrorOnce(errorMock);

        expect(await sut.handle(makeRequest())).toEqual(badRequest(errorMock));
    });

    it("Should return 500 if the controller throws any error", async () => {
        const errorMock = new Error();

        controllerMock.mockErrorOnce(errorMock);

        expect(await sut.handle(makeRequest())).toEqual(serverError(errorMock));
    });

    it("Should call the `LoggerError.error` with the correct error if the controller throws any error", async () => {
        const errorMock = new Error();

        controllerMock.mockError(errorMock);

        await sut.handle(makeRequest());

        loggerErrorMock.assert(errorMock.stack);
    });
});
