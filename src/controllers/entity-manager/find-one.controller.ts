import type { IViewModel } from "@mosconautas/data";
import type { IReadRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import { IController, IRequest, IResponse, badRequest, ok } from "@mosconautas/router";

export class FindOneController<T extends { id: string | number }> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _readRepository: IReadRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const where = request.query.where ? JSON.parse(request.query.where) : null;
        if (where === null) {
            return badRequest(new NotFoundException());
        }

        const entity = await this._readRepository.findOne({ where: where });
        if (entity === null) {
            return badRequest(new NotFoundException());
        }

        return ok(await this._viewModel.toJSON(entity));
    }
}
