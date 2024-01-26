import type { IFileSystem } from "@mosconautas/io";
import type { FastifyInstance } from "fastify";
import type { IRouterLoader } from "../../router";
import { Middleware } from "../facade";
import { RouterReader } from "../router.reader";
import { FastifyRouter } from "./fastify.router";

export class FastifyLoader extends RouterReader implements IRouterLoader {
    constructor(
        fileSystem: IFileSystem,
        private readonly _app: FastifyInstance,
        private readonly _settings: {
            setup?: (app: FastifyInstance) => void | Promise<void>;
            middlewares?: Middleware;
        }
    ) {
        super(fileSystem);
    }

    public async load(path: string): Promise<void> {
        const routes = await this.read(path);

        await this._settings.setup?.(this._app);

        for (const route of routes) {
            this._app.register(
                async (app) => {
                    await route.loader(new FastifyRouter(app, this._settings.middlewares));
                },
                { prefix: route.prefix }
            );
        }
    }
}
