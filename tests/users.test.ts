import { describe, expect, it } from "vitest";
import { addSkill, createUser, filterUsersByCountry, findUserByEmail } from "../src/users";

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

describe("createUser tests", () => {

    it("should return a well formed user", () => {
        expect(createdFullUser).toEqual({
            id: expect.any(Number),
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

describe("auxiliary user functions tests", () => {
    it("adding skill to a user w/o skills is possible", () => {
        const skilledUser = addSkill(createdSimpleUser, "skiing");
        expect(skilledUser.skills).toHaveLength(1);
    })

    it("addSkill doesn't mutate the original user", () => {
        addSkill(createdFullUser, "devops")
        expect(createdFullUser.skills).toHaveLength(2);
    })

    it("findUserByEmail returns Null if user not found", () => {
        expect(findUserByEmail([createdFullUser, createdSimpleUser], "doesnt@exist.com")).toBeNull();
    })

    it("findUserByEmail throws if email argument isn't an email (regex test)", () => {
        expect(() => findUserByEmail([createdFullUser, createdSimpleUser], "notanemail")).toThrow();
    })

    it("findUserByEmail happy path (existing mail)", () => {
        expect(findUserByEmail([createdFullUser, createdSimpleUser], "janedoe@test.com")).toEqual(createdFullUser);
    })

    it("filterUsersByCountry is an empty list if there are no matches", () => {
        expect(filterUsersByCountry([createdFullUser, createdSimpleUser], "Zimbabwe")).toHaveLength(0);
    })

    it("filterUsersByCountry is an empty list if no users are provided", () => {
        expect(filterUsersByCountry([], "Poland")).toHaveLength(0);
    })

    it("filterUsersByCountry happy path", () => {
        expect(filterUsersByCountry([createdFullUser, createdSimpleUser], "US")).toEqual([createdFullUser]);
    })
})