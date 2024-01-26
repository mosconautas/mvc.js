import { NotFoundException } from "@mosconautas/error";
import { HttpStatusCode } from "@mosconautas/http";
import type { IResponse } from "../controller";
import { ForbiddenError, InternalServerError, UnauthorizedError } from "./errors";

export function ok<T>(data: T): IResponse<T> {
    return { statusCode: HttpStatusCode.Ok, body: data };
}

export function created<T>(data: T): IResponse<T> {
    return { statusCode: HttpStatusCode.Created, body: data };
}

export function noContent(): IResponse {
    return { statusCode: HttpStatusCode.NoContent, body: null };
}

export function accepted(): IResponse {
    return { statusCode: HttpStatusCode.Accepted, body: null };
}

export function badRequest(error: Error | Record<string, any>): IResponse {
    return { statusCode: HttpStatusCode.BadRequest, body: error };
}

export function notFound(message?: string): IResponse {
    return {
        statusCode: HttpStatusCode.NotFound,
        body: new NotFoundException(message),
    };
}

export function unauthorized(message?: string): IResponse {
    return {
        statusCode: HttpStatusCode.Unauthorized,
        body: new UnauthorizedError(message),
    };
}

export function forbidden(message?: string): IResponse {
    return {
        statusCode: HttpStatusCode.Forbidden,
        body: new ForbiddenError(message),
    };
}

export function serverError(error: Error): IResponse {
    return {
        statusCode: HttpStatusCode.InternalServerError,
        body: new InternalServerError(error.stack),
    };
}

export function redirectTo(url: URL | string): IResponse {
    return { statusCode: HttpStatusCode.PermanentRedirect, redirectUrl: url };
}
