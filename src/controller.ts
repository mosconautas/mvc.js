import type { HttpMethod, HttpStatusCode } from "@mosconautas/http";

export interface IController {
	handle(request: Partial<IRequest>): Promise<IResponse>;
}

export interface IResponse<Body = any> {
	statusCode: HttpStatusCode;
	body?: Body | null;
	redirectUrl?: URL | string;
	headers?: Headers;
}

export interface IRequest<Body = any, Params = any, Query = any> {
	url: string;
	method: HttpMethod;
	body: Body;
	params: Params;
	query: Query;
	origin: string;
	headers: Headers;
	[key: string]: any;
}
