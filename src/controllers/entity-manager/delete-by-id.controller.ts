import type { IWriteRepository } from "@mosconautas/database";
import { NotFoundException } from "@mosconautas/error";
import type { IController, IRequest, IResponse } from "../../controller";
import { badRequest, noContent } from "../../facade";

export class DeleteByIdController<T extends { id: string | number }> implements IController {
    constructor(private readonly _writeRepository: IWriteRepository<T>) {}

    public async handle(request: IRequest): Promise<IResponse> {
        const ids: string[] = request.params?.id?.split(",");

        if (ids.length > 1) {
            const deleteds = await this._writeRepository.deleteById(ids);
            if (deleteds.includes(false)) {
                return badRequest(
                    new NotFoundException(
                        `Some resources with ids "${ids
                            .filter((id, index) => deleteds[index] === false)
                            .join(", ")}" were not found.`
                    )
                );
            }

            return noContent();
        }

        const deleted = await this._writeRepository.deleteById(ids[0]);
        if (deleted === false) {
            return badRequest(new NotFoundException(`The resource with id "${request.params.id}" was not found.`));
        }

        return noContent();
    }
}
