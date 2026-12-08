export type Post = {
    id: number;
    title: string;
    body: string;
    authorId: number;
    tags: string[];
    createdAt?: string;
}

export function createPost(input: Post) {
    return {
        id: input.id,
        title: input.title,
        body: input.body,
        authorId: input.authorId,
        tags: input.tags,
        createdAt: input.createdAt
    }
}