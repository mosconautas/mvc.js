import { DomainException } from "@mosconautas/error";

export class InternalServerError extends DomainException {
    constructor(stack?: string) {
        super("Internal server error");

        this.stack = stack;
    }
}

export class ForbiddenError extends DomainException {
    constructor(message?: string) {
        super(
            message ??
                "I’m sorry. I know who you are, I believe who you say you are, but you just don’t have permission to access this resource. Maybe if you ask the system administrator nicely, you’ll get permission. But please don’t bother me again until your predicament changes."
        );
    }
}

export class UnauthorizedError extends DomainException {
    constructor(message?: string) {
        super(
            message ??
                "You aren’t authenticated, either not authenticated at all or authenticated incorrectly, but please reauthenticate and try again."
        );
    }
}
