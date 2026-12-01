export type FormState = {
    error?: string;
    message?: string;
} | undefined;
export function text(formData: FormData, key: string) {
    return value(formData, key).trim();
}
export function value(formData: FormData, key: string) {
    const entry = formData.get(key);
    return typeof entry === "string" ? entry : "";
}
export function positiveInteger(input: string, maximum = Number.MAX_SAFE_INTEGER): number | null {
    if (!/^[1-9]\d*$/.test(input))
        return null;
    const number = Number(input);
    return Number.isSafeInteger(number) && number <= maximum ? number : null;
}
