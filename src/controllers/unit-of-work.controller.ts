import type { IUnitOfWork } from "@mosconautas/database";
import type { IController, IRequest, IResponse } from "@mosconautas/router";

export class UnitOfWorkController implements IController {
	constructor(
		private readonly _controller: IController,
		private readonly _unitOfWork: IUnitOfWork,
	) {}

	public async handle(request: IRequest): Promise<IResponse> {
		try {
			await this._unitOfWork.initialize();

			const httpResponse = await this._controller.handle(request);

			if (httpResponse.statusCode >= 200 && httpResponse.statusCode < 300) {
				await this._unitOfWork.commit();
			} else {
				await this._unitOfWork.rollback();
			}

			return httpResponse;
		} catch (error) {
			if (this._unitOfWork.isInitialized) {
				await this._unitOfWork.rollback();
			}

			throw error;
		}
	}
}
