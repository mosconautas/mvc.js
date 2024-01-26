import { HttpMethod } from "@mosconautas/http";
import type { IRequest } from "../src";

export function makeRequest<T, B, P, Q>(request?: Partial<IRequest<B, P, Q>> & T): IRequest<B, P, Q> & T {
    return Object.assign({}, request, {
        url: request?.url ?? "http://localhost:3000",
        method: request?.method ?? HttpMethod.Get,
        body: request?.body ?? {},
        query: request?.query ?? {},
        params: request?.params ?? {},
        headers: request?.headers ?? new Headers(),
    }) as any;
}
