import type { IUnitOfWork } from "@mosconautas/database";
import type { IController, IRequest, IResponse } from "@mosconautas/router";

export class UnitOfWorkController implements IController {
    constructor(
        private readonly _controller: IController,
        private readonly _unitOfWork: IUnitOfWork,
    ) {}

    public async handle(request: IRequest): Promise<IResponse> {
        return await this._unitOfWork.run(async () => {
            return await this._controller.handle(request);
        });
    }
}
