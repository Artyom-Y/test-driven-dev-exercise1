import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

const fullUser = {
    name: "Jane Doe",
    email: "janedoe@test.com",
    address: {
        city: "Texas, Dallas",
        country: "US"
    },
    skills: ["writing", "cooking"],
    avatar: "https://www.svgrepo.com/show/452030/avatar-default.svg"
}

const simpleUser = {
    name: "Terry",
    email: "terry@test.com"
}
const createdFullUser = createUser(fullUser);

const createdSimpleUser = createUser(simpleUser);

describe("user related functions", () => {
    it("should return a well formed user", () => {
        expect(createdFullUser).toEqual({
            id: 0,
            name: "Jane Doe",
            email: "janedoe@test.com",
            address: {
                city: "Texas, Dallas",
                country: "US"
            },
            skills: ["writing", "cooking"],
            avatar: "https://www.svgrepo.com/show/452030/avatar-default.svg"
        });
    });

    it("check that address has 2 defined properties", () => {
        expect(createdFullUser.address.city).toBe("Texas, Dallas");
        expect(createdFullUser.address.country).toBe("US");
    });

    it("check that unpassed arguments become null fields", () => {
        expect(createdSimpleUser).toMatchObject({
            name: "Terry",
            email: "terry@test.com",
            address: {
                city: null,
                country: null
            },
            skills: [],
            avatar: null
        });
    });

    it("must throw when user has an incorrect email", () => {
        const badEmailUser = structuredClone(fullUser);
        badEmailUser.email = "wrong";
        expect(() => createUser(badEmailUser)).toThrow();
    });

    it("unprovided fields are null", () => {
        expect(createdSimpleUser.avatar).toBeNull();
        expect(createdSimpleUser.address.country).toBeNull();
        expect(createdSimpleUser.address.city).toBeNull();
    });

    it("check if nested properties are there", () => {
        expect(createdFullUser).toHaveProperty("address.country");
        expect(createdFullUser).toHaveProperty("address.city");
    });

    it("check if skills have length 2", () => {
        expect(createdFullUser.skills).toHaveLength(2);
    });

    it("check if skills contain the same strings", () => {
        expect(createdFullUser.skills).toContain("writing");
        expect(createdFullUser.skills).toContain("cooking");
    });

    it("check if id is greater than 0", () => {
        expect(createdFullUser.id).toBeGreaterThanOrEqual(0);
    });

});