import type { IViewModel } from "@mosconautas/data";
import type { IReadRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import { IController, IRequest, IResponse, badRequest, ok } from "@mosconautas/router";

export class FindByIdController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _readRepository: IReadRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const ids: string[] = request.params?.id?.split(",");

        if (ids.length > 1) {
            const entities = await this._readRepository.findById(ids);

            return ok(await Promise.all(entities.map((entity) => this._viewModel.toJSON(entity))));
        }

        const entity = await this._readRepository.findById(ids[0]);
        if (entity === null) {
            return badRequest(new NotFoundException(`The resource with id "${request.params.id}" was not found.`));
        }

        return ok(await this._viewModel.toJSON(entity));
    }
}
