import type { IDto, IViewModel } from "@mosconautas/data";
import type { IWriteRepository } from "@mosconautas/database";
import { IController, IRequest, IResponse, created } from "@mosconautas/router";

export class CreateController<T extends { id: object }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _dataTransferObject: IDto<IRequest, T>,
        private readonly _writeRepository: IWriteRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._writeRepository
            .insert(await this._dataTransferObject.toDto(request))
            .then(async (entity) => {
                return created(await this._viewModel.toJSON(entity));
            });
    }
}
