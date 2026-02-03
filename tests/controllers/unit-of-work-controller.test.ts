import type { IUnitOfWork } from "@mosconautas/database";
import { UnitOfWorkCommiterMock, UnitOfWorkInitializerMock, UnitOfWorkRollbackMock } from "@mosconautas/database/mocks";
import { badRequest, noContent } from "@mosconautas/router";
import { combine } from "@mosconautas/test";
import { ControllerMock, makeRequest } from "../../mocks";
import { UnitOfWorkController } from "../../src";

describe.skip(UnitOfWorkController.name, () => {
    let unitOfWorkInitializerMock: UnitOfWorkInitializerMock<any>;
    let unitOfWorkRollbackMock: UnitOfWorkRollbackMock;
    let unitOfWorkCommiterMock: UnitOfWorkCommiterMock;
    let controllerMock: ControllerMock;
    let sut: UnitOfWorkController;

    beforeEach(() => {
        unitOfWorkInitializerMock = new UnitOfWorkInitializerMock();
        unitOfWorkRollbackMock = new UnitOfWorkRollbackMock();
        unitOfWorkCommiterMock = new UnitOfWorkCommiterMock();
        controllerMock = new ControllerMock();
        sut = new UnitOfWorkController(
            controllerMock,
            combine<IUnitOfWork>({
                commit: unitOfWorkCommiterMock,
                rollback: unitOfWorkRollbackMock,
                initialize: unitOfWorkInitializerMock,
                get isInitialized() {
                    return true;
                },
            }),
        );
    });

    it("Should commit the unit of work when the controller returns a successful response", async () => {
        const requestMock = makeRequest();
        const responseMock = noContent();

        controllerMock.mockValueOnce(responseMock);

        const httpResponse = await sut.handle(requestMock);

        expect(httpResponse).toBe(responseMock);

        unitOfWorkCommiterMock.calledOnce();
        unitOfWorkRollbackMock.calledNever();
    });

    it("Should rollback the unit of work when the controller returns a failed response", async () => {
        const requestMock = makeRequest();
        const responseMock = badRequest(new Error("Bad request"));

        controllerMock.mockValueOnce(responseMock);

        const httpResponse = await sut.handle(requestMock);

        expect(httpResponse).toBe(responseMock);

        unitOfWorkCommiterMock.calledNever();
        unitOfWorkRollbackMock.calledOnce();
    });

    it("Should rollback the unit of work when the controller throws an error", async () => {
        const requestMock = makeRequest();
        const errorMock = new Error("Error");

        controllerMock.mockImplementationOnce(() => {
            throw errorMock;
        });

        await expect(sut.handle(requestMock)).rejects.toBe(errorMock);

        unitOfWorkCommiterMock.calledNever();
        unitOfWorkRollbackMock.calledOnce();
    });
});
