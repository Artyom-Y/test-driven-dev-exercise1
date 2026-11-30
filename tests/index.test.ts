import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error_messages";


describe("testing sayHello fn", () => {
    it("should return 'Hello BOB' whhen 'sayHello(bob)' function is called", () => {
        const result = sayHello("bob");
        expect(result).toBe("Hello BOB")
    });

    it.each([
        [12, "a number"], //value and description
        [null, "this is a null"],
        [undefined, "undefined value"],
        [{ name: "test one" }, "object passed"],
        [["bob", "mary"], "passed an array"]
    ])(`throws error: %s, %s. Error message ${ERROR_MESSAGES.stringError}`, (input: unknown, _description: string) => {
        expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
    });
    // it("should throw an error if I provide a number", () => {
    //     expect(() => { sayHello(12) }).toThrow(ERROR_MESSAGES.stringError);
    // })
    // it("should throw an error when given an object", () => {
    //     expect(() => { sayHello({ name: "bob", address: "11 rue" }) }).toThrow(ERROR_MESSAGES.stringError);
    // })
    // it("should throw an error when given an array", () => {
    //     expect(() => { sayHello([123, "name", false]) }).toThrow(ERROR_MESSAGES.stringError);
    // })
    // it("should throw an error when given a boolean", () => {
    //     expect(() => { sayHello(true) }).toThrow(ERROR_MESSAGES.stringError);
    // })
})