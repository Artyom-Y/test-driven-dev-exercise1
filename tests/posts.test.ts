import { describe, expect, it } from "vitest";
import { countPostsByAuthor, createPost, getPostsByAuthor } from "../src/posts";

const post1 = {
    title: "Hello world",
    body: "Lorem ipsum dolor sit amet",
    authorId: 0,
    tags: ["init", "test", "placeholder"]
}

const post2 = {
    title: "Test",
    body: "Second post by author 0",
    authorId: 0,
    tags: ["minimalistic"]
}

const post3 = {
    title: "Last one",
    body: "No tags here",
    authorId: 1
}

const createdPost1 = createPost(post1);
const createdPost2 = createPost(post2);
const createdPost3 = createPost(post3);

const allPosts = [createdPost1, createdPost2, createdPost3];

describe("createPost tests", () => {
    it("check that created post has all expected fields", () => {
        expect(createdPost1).toEqual({
            id: expect.any(Number),
            title: "Hello world",
            body: "Lorem ipsum dolor sit amet",
            authorId: 0,
            tags: ["init", "test", "placeholder"],
            createdAt: expect.any(String)
        });
    })

    it("check that creating a post with no tags makes tags an empty array", () => {
        expect(createdPost3.tags).toHaveLength(0);
    })

    it("check that ids are assigned properly", () => {
        expect(createdPost2.id - createdPost1.id).toBe(1);
        expect(createdPost3.id - createdPost2.id).toBe(1);
    })
})

describe("post auxiliary functions tests", () => {
    it("getPostsByAuthor returns all the posts", () => {
        expect(getPostsByAuthor(allPosts, 0)).toEqual([createdPost1, createdPost2]);
    })

    it("getPostsByAuthor returns an empty array if no posts match", () => {
        expect(getPostsByAuthor(allPosts, -1)).toHaveLength(0);
    })

    it("getPostsByAuthor returns an empty array if no posts provided", () => {
        expect(getPostsByAuthor([], 1)).toHaveLength(0);
    })

    it.each([
        [allPosts, 0, 2],
        [allPosts, 1, 1],
        [allPosts, -1, 0],
        [[], 1, 0]
    ])(`countPostsByAuthor($0, $1) must return $2`, (posts, authorId, expected) => {
        expect(countPostsByAuthor(posts, authorId)).toBe(expected);
    });
})