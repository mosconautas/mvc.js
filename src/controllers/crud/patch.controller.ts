import type { IDto } from "@mosconautas/data";
import type { IRepository } from "@mosconautas/database";
import { IController, IRequest, IResponse, noContent } from "@mosconautas/router";

/** @deprecated In development */
export class PatchController<T extends { id: any }> implements IController {
    constructor(
        private readonly _repository: IRepository<T>,
        private readonly _dataTransferObject: IDto<IRequest, T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._repository
            .set([["id" as any, "==", request.params.id]], await this._dataTransferObject.toDto(request))
            .then(() => {
                return noContent();
            });
    }
}
