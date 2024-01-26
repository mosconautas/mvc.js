import type { IFileSystem } from "@mosconautas/io";
import { Router, type Application } from "express";
import type { IRouterLoader } from "../../router";
import { Middleware } from "../facade";
import { RouterReader } from "../router.reader";
import { ExpressRouter } from "./express.router";

export class ExpressLoader extends RouterReader implements IRouterLoader {
    constructor(
        fileSystem: IFileSystem,
        private readonly _app: Application,
        private readonly _settings: {
            setup?: (app: Application) => void | Promise<void>;
            middlewares?: Middleware;
        }
    ) {
        super(fileSystem);
    }

    public async load(path: string): Promise<void> {
        const routes = await this.read(path);

        await this._settings.setup?.(this._app);

        for (const route of routes) {
            const router = Router();

            await route.loader(new ExpressRouter(router, this._settings.middlewares));

            this._app.use(route.prefix, router);
        }
    }
}
