import { MultipartFile } from "@fastify/multipart";
import { IController, IRequest, IResponse } from "@mosconautas/router";
import { File } from "node:buffer";

export abstract class MultipartBaseController implements IController {
    constructor(private readonly _controller: IController) {}

    public abstract handle(request: IRequest): Promise<IResponse>;

    protected async _handle(request: IRequest, field: string, multiple: boolean): Promise<IResponse> {
        const files: File[] = [];

        for await (const part of request.root.parts()) {
            if (part.type !== "file") {
                request.body ??= {};
                request.body[part.fieldname] = part.value;
                continue;
            }

            if (part.fieldname !== field) {
                continue;
            }

            files.push(await this._adaptFile(part));
        }

        return this._controller.handle({
            ...request,
            file: multiple ? undefined : files.at(0),
            files: multiple ? files : undefined,
        });
    }

    protected async _adaptFile(file: MultipartFile): Promise<File> {
        return new File([await file.toBuffer()], file.filename, {
            type: file.mimetype,
        });
    }
}
