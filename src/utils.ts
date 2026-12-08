export function isValidEmail(email: string) {
    const validEmail = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm
    if (!validEmail.test(email)) {
        throw new Error("email format incorrect");
    }
}