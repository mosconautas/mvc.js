import type { IViewModel } from "@mosconautas/data";
import type { IReadRepository } from "@mosconautas/database";
import { IController, IRequest, IResponse, ok } from "@mosconautas/router";

export class FindController<T extends object> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<T>,
        private readonly _readRepository: IReadRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const where = request.query?.where ? JSON.parse(request.query.where) : [];
        const orderBy = request.query.orderBy ? JSON.parse(request.query.orderBy) : [];

        const entities = await this._readRepository.find({
            pageSize: request.query.pageSize,
            where: where,
            orderBy: orderBy,
        });

        return ok(await Promise.all(entities.map((entity) => this._viewModel.toJSON(entity))));
    }
}
