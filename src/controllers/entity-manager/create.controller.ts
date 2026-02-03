import type { IDataTransferObject, IViewModel } from "@mosconautas/data";
import type { IWriteRepository } from "@mosconautas/database";
import { IController, IRequest, IResponse, created } from "@mosconautas/router";

export class CreateController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _dataTransferObject: IDataTransferObject<IRequest, T>,
        private readonly _writeRepository: IWriteRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._writeRepository
            .insert(await this._dataTransferObject.toDataTransferObject(request))
            .then(async (entity) => {
                return created(await this._viewModel.toJSON(entity));
            });
    }
}
