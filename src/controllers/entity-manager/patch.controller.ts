import type { IDataTransferObject, IViewModel } from "@mosconautas/data";
import type { IRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import { IController, IRequest, IResponse, badRequest, ok } from "@mosconautas/router";

/** @deprecated In development */
export class PatchController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _dataTransferObject: IDataTransferObject<{ entity: T; request: IRequest }, T>,
        private readonly _repository: IRepository<T>
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const oldEntity = await this._repository.findById(request.params.id);
        if (oldEntity === null) {
            return badRequest(new NotFoundException(`The resource with id "${request.params.id}" was not found.`));
        }

        const { updated, entity } = await this._repository.update(
            this._dataTransferObject.toDataTransferObject({ entity: oldEntity, request: request })
        );
        if (updated === false) {
            return badRequest(new NotFoundException(`The resource with id "${request.params.id}" was not found.`));
        }

        return ok(this._viewModel.toJSON(entity));
    }
}
