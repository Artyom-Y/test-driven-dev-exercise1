import { ERROR_MESSAGES } from "./assets/error_messages";

export function sayHello(name: any) {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.stringError)
    }
    return `Hello ${name.toUpperCase()}`;
}
