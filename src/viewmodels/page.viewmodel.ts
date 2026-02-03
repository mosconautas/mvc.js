import type { IViewModel } from "@mosconautas/data";
import type { Page } from "@mosconautas/database";

export class PageViewModel<Input, Output> implements IViewModel<Page<Input>, Partial<Page<Output>>> {
    constructor(private readonly _viewModel: IViewModel<Input, Output>) {}

    public async toJSON(page: Page<Input>, context?: object): Promise<Partial<Page<Output>>> {
        return {
            data: await Promise.all(page.data.map((item) => this._viewModel.toJSON(item, context))),
            pageSize: page.pageSize,
            pageToken: page.pageToken,
            nextPageToken: page.nextPageToken,
            prevPageToken: page.prevPageToken,
        };
    }

    public static of<T, E>(viewModel: IViewModel<T, E>): PageViewModel<T, E> {
        return new PageViewModel(viewModel);
    }
}
