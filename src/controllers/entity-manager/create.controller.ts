import type { IDataTransferObject, IViewModel } from "@mosconautas/data";
import type { IWriteRepository } from "@mosconautas/database";
import { DomainException } from "@mosconautas/error";
import { IController, IRequest, IResponse, badRequest, created } from "@mosconautas/router";

export class CreateController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _dataTransferObject: IDataTransferObject<IRequest, T>,
        private readonly _writeRepository: IWriteRepository<T>
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const { inserted, entity } = await this._writeRepository.insert(
            this._dataTransferObject.toDataTransferObject(request)
        );
        if (inserted === false) {
            return badRequest(new DomainException("Entity not created"));
        }

        return created(this._viewModel.toJSON(entity));
    }
}
