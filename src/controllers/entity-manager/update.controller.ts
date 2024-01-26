import type { IDataTransferObject, IViewModel } from "@mosconautas/data";
import type { IWriteRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import type { IController, IRequest, IResponse } from "../../controller";
import { badRequest, ok } from "../../facade";

export class UpdateController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _dataTransferObject: IDataTransferObject<IRequest, T>,
        private readonly _writeRepository: IWriteRepository<T>
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const { updated, entity } = await this._writeRepository.update(
            this._dataTransferObject.toDataTransferObject(request)
        );
        if (updated === false) {
            return badRequest(
                new NotFoundException(
                    `The resource with id "${request.params.id}" was not found or does not contain changes to be applied`
                )
            );
        }

        return ok(this._viewModel.toJSON(entity));
    }
}
