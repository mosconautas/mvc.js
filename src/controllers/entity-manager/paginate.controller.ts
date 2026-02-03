import type { IViewModel } from "@mosconautas/data";
import type { IReadRepository, Page } from "@mosconautas/database";
import { IController, IRequest, IResponse, ok } from "@mosconautas/router";

export class PaginateController<T extends object> implements IController {
    constructor(
        private readonly _viewModel: IViewModel<Page<T>>,
        private readonly _readRepository: IReadRepository<T>,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const where = request.query?.where ? JSON.parse(request.query.where) : [];
        const orderBy = request.query.orderBy ? JSON.parse(request.query.orderBy) : [];

        const entities = await this._readRepository.paginate({
            page: Number.parseInt(request.query.page),
            pageSize: Number.parseInt(request.query.pageSize),
            where: where,
            orderBy: orderBy,
            direction: request.query.direction,
            pageToken: request.query.pageToken,
        });

        return ok(await this._viewModel.toJSON(entities));
    }
}
