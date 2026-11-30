import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe("user related functions", () => {
    it("should return a well formed user", () => {
        const newUser = createUser({
            avatar: "image.png",
            email: "example@example.com",
            name: "Example Name"
        });

        expect(newUser).toEqual({
            avatar: "image.png",
            email: "example@example.com",
            name: "Example Name"
        });
    });
    it("check for object formatiing", () => {
        const newUser = createUser({
            avatar: "image.png",
            email: "example@example.com",
            name: "Example Name"
        });

        expect(newUser).toMatchObject({
            //TODOs
        });
    });
});