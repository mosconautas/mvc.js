import type { HttpMethod } from "@mosconautas/http";
import { ControllerFactory } from "./routers";

export interface IRouter<T = any> extends IRouterAdapter, IRouterBuilder {
    native: T;
}

export interface IRouterAdapter {
    adapt(factory: ControllerFactory): any;
}

export interface IRouterBuilder {
    /**
     * @description
     * Request a path with a method and a controller
     */
    request(path: string, method: HttpMethod, factory: ControllerFactory): Promise<void>;

    get(path: string, factory: ControllerFactory): Promise<void>;
    post(path: string, factory: ControllerFactory): Promise<void>;
    put(path: string, factory: ControllerFactory): Promise<void>;
    delete(path: string, factory: ControllerFactory): Promise<void>;
    patch(path: string, factory: ControllerFactory): Promise<void>;
    head(path: string, factory: ControllerFactory): Promise<void>;
    options(path: string, factory: ControllerFactory): Promise<void>;
}

export interface IRouterLoader {
    /**
     * Load all routers from a base path
     * @param routesPath The base path to load routers from
     * @example
     * // Load all routers from the ./routers folder
     * const router = new Router(FileSystem.instance);
     * const routers = await router.load("./routers");
     *
     * for (const router of routers) {
     *    app.use(router);
     * }
     *
     * app.listen(3000);
     */
    load(path: string): Promise<void>;
}

export interface IRouterReader {
    read(path: string): Promise<IRouterReader.Router[]>;
}

export namespace IRouterReader {
    export type Loader = (router: IRouter) => Promise<void>;
    export interface Router {
        loader: Loader;
        prefix: string;
        filename: string;
    }
}

export interface IRoute<Server> {
    get path(): string;
    get method(): HttpMethod;
    get controller(): ControllerFactory;

    use(server: IRouter): Promise<void>;
}
