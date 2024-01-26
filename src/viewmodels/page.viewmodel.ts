import type { IViewModel } from "@mosconautas/data";
import type { Page } from "@mosconautas/database";

export class PageViewModel<Input, Output> implements IViewModel<Page<Input>, Page<Output>> {
	constructor(private readonly _viewModel: IViewModel<Input, Output>) {}

	public toJSON(object: Page<Input>, context?: object): Page<Output> {
		return {
			data: object.data.map((item) => this._viewModel.toJSON(item, context)),
			total: object.total,
		};
	}

	public static of<T, E>(viewModel: IViewModel<T, E>): PageViewModel<T, E> {
		return new PageViewModel(viewModel);
	}
}
