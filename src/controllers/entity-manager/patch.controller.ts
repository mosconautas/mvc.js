import type { IDataTransferObject } from "@mosconautas/data";
import type { IRepository } from "@mosconautas/database";
import { IController, IRequest, IResponse, noContent } from "@mosconautas/router";

/** @deprecated In development */
export class PatchController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _repository: IRepository<T>,
        private readonly _dataTransferObject: IDataTransferObject<IRequest, T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._repository
            .set([["id" as any, "==", request.params.id]], await this._dataTransferObject.toDataTransferObject(request))
            .then(() => {
                return noContent();
            });
    }
}
