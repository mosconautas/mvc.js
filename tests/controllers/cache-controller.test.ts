import type { ICaching } from "@mosconautas/caching";
import { CachingGetterMock, CachingSetterMock } from "@mosconautas/caching/mocks";
import { LoggerDebugMock } from "@mosconautas/logger/mocks";
import { noContent, notFound } from "@mosconautas/router";
import { combine } from "@mosconautas/test";
import { ControllerMock, makeRequest } from "../../mocks";
import { CacheController } from "../../src";

describe(CacheController.name, () => {
    let cachingGetterMock: CachingGetterMock;
    let cachingSetterMock: CachingSetterMock;
    let loggerDebugMock: LoggerDebugMock;
    let controllerMock: ControllerMock;
    let sut: CacheController;

    beforeEach(() => {
        cachingGetterMock = new CachingGetterMock();
        cachingSetterMock = new CachingSetterMock();
        loggerDebugMock = new LoggerDebugMock();
        controllerMock = new ControllerMock();

        sut = new CacheController(
            combine<ICaching>({
                get: cachingGetterMock,
                set: cachingSetterMock,
            }),
            controllerMock,
            loggerDebugMock
        );
    });

    it("Should return cached response", async () => {
        const responseMock = noContent();

        cachingGetterMock.mockValueOnce(responseMock);

        expect(await sut.handle(makeRequest())).toBe(responseMock);
    });

    it("Should create a cache key with the correct request", async () => {
        const requestMock = makeRequest();

        controllerMock.mockValueOnce(notFound());

        await sut.handle(requestMock);

        cachingGetterMock.assert(`${requestMock.method}:${requestMock.url}`, {
            parse: JSON.parse,
        });
    });

    it("Should call controller if cache is not found", async () => {
        controllerMock.mockValueOnce(noContent());
        cachingSetterMock.mockValueOnce(Promise.resolve());

        await sut.handle(makeRequest());

        controllerMock.called();
    });

    it("Should call controller with the correct request", async () => {
        const requestMock = makeRequest();

        controllerMock.mockValueOnce(notFound());

        await sut.handle(requestMock);

        controllerMock.assert(requestMock);
    });

    it("Should save cache if controller returns 2xx", async () => {
        const responseMock = noContent();
        const requestMock = makeRequest();

        controllerMock.mockValueOnce(responseMock);
        cachingSetterMock.mockValueOnce(Promise.resolve());

        await sut.handle(requestMock);

        cachingSetterMock.assert(`${requestMock.method}:${requestMock.url}`, responseMock);
    });

    it("Should not save cache if controller returns 3xx", async () => {
        const responseMock = notFound();

        controllerMock.mockValueOnce(responseMock);
        cachingSetterMock.mockValueOnce(void 0);

        await sut.handle(makeRequest());

        cachingSetterMock.calledNever();
    });

    it("Should log when cache is saved", async () => {
        const requestMock = makeRequest();

        controllerMock.mockValueOnce(noContent());
        cachingSetterMock.mockValueOnce(Promise.resolve());

        await sut.handle(requestMock);

        loggerDebugMock.assert(`Saved cache for key: ${requestMock.method}:${requestMock.url}`);
    });

    it("Should log when cache is not saved", (done) => {
        const errorMock = new Error("any");
        const requestMock = makeRequest();

        controllerMock.mockValueOnce(noContent());
        cachingSetterMock.mockErrorOnce(errorMock);

        loggerDebugMock.mockImplementationOnce(() => {
            loggerDebugMock.assert(`Unable to save cache for key: ${requestMock.method}:${requestMock.url}`, errorMock);
            done();
        });

        sut.handle(requestMock);
    });
});
