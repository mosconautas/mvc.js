import { SystemException } from "@mosconautas/error";
import type { IFileSystem } from "@mosconautas/io";
import type { IRouterReader } from "../router";

export abstract class RouterReader implements IRouterReader {
    constructor(private readonly _fs: IFileSystem) {}

    public async read(
        basePath: string,
        routes: IRouterReader.Router[] = [],
        suffixPath = ""
    ): Promise<IRouterReader.Router[]> {
        const path = `${basePath}${suffixPath}`;
        const directs = await this._fs.readdir(path);

        for (const direct of directs) {
            if (direct.isDirectory) {
                await this.read(basePath, routes, `${suffixPath}/${direct.name}`);
                continue;
            }

            if ((direct.isFile && direct.name.endsWith(".js")) || direct.name.endsWith(".ts")) {
                const { default: loader } = await import(`${path}/${direct.name}`);

                if (typeof loader !== "function") {
                    throw new SystemException(`The file ${path}/${direct.name} does not export a function`);
                }

                routes.push({
                    loader: loader,
                    prefix: suffixPath,
                    filename: `${path}/${direct.name}`,
                });
            }
        }

        return routes;
    }
}
