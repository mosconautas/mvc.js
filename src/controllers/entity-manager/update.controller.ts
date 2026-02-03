import type { IDataTransferObject, IViewModel } from "@mosconautas/data";
import type { IWriteRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import { IController, IRequest, IResponse, badRequest, ok } from "@mosconautas/router";

export class UpdateController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _writeRepository: IWriteRepository<T>,
        private readonly _dataTransferObject: IDataTransferObject<IRequest, T | T[]>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const dto = await this._dataTransferObject.toDataTransferObject(request);
        const entities = Array.isArray(dto) ? dto : [dto];

        const updated = await this._writeRepository.update(entities);
        if (updated.length === 0) {
            return badRequest(
                new NotFoundException(
                    `The resource with id "${request.params.id}" was not found or does not contain changes to be applied`,
                ),
            );
        }

        if (Array.isArray(dto)) {
            return ok(await Promise.all(updated.map((entity) => this._viewModel.toJSON(entity))));
        }

        return ok(await this._viewModel.toJSON(updated[0]));
    }
}
