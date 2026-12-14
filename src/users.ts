import { isValidEmail } from "./utils"

export type User = {
    id?: number;
    name: string;
    email: string;
    address: {
        city: string | null,
        country: string | null
    };
    skills: string[];
    avatar: string | null;

}

type userInput = {
    name: string;
    email: string;
    address?: {
        city?: string | null,
        country?: string | null
    };
    skills?: string[];
    avatar?: string | null;
}

let nextId = 0;

export function createUser(input: userInput): User {
    isValidEmail(input.email);
    return {
        id: nextId++,
        name: input.name,
        email: input.email,
        address: {
            city: input.address?.city ?? null,
            country: input.address?.country ?? null
        },
        skills: [...(input.skills ?? [])],
        avatar: input.avatar ?? null,
    };
}

export function addSkill(user: User, skill: string): User {
    return { ...user, skills: [...user.skills, skill] }
}

export function findUserByEmail(users: User[], email: string): User | null {
    isValidEmail(email);
    return users.find((user) => user.email === email) ?? null;
}

export function filterUsersByCountry(users: User[], country: string): User[] {
    return users.filter((user) => user.address?.country === country);
}