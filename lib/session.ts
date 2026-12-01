import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "./types";
export const TOKEN_COOKIE = "token";
type Claims = {
    Name: string;
    Role: Role;
    UserId: string;
    GroupId: string;
    exp: string;
};
export type Session = {
    token: string;
    userId: number;
    role: Role;
    name: string;
};
function decode(token: string): Claims | null {
    try {
        if (typeof token !== "string" || token.split(".").length !== 3)
            return null;
        const claims = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
        if (!claims || typeof claims !== "object" ||
            !["Manager", "PersonalTrainer", "Client"].includes(claims.Role) ||
            typeof claims.Name !== "string" ||
            !/^[1-9]\d*$/.test(String(claims.UserId)) ||
            !Number.isSafeInteger(Number(claims.UserId)) ||
            !["string", "number"].includes(typeof claims.exp) ||
            !Number.isSafeInteger(Number(claims.exp)) ||
            Number(claims.exp) <= Date.now() / 1000 ||
            Number(claims.exp) > 8640000000000)
            return null;
        return claims;
    }
    catch {
        return null;
    }
}
export async function saveToken(token: string) {
    const claims = decode(token);
    if (!claims)
        throw new Error("Invalid or expired token");
    (await cookies()).set(TOKEN_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: new Date(Number(claims.exp) * 1000),
    });
}
export async function deleteToken() {
    (await cookies()).delete(TOKEN_COOKIE);
}
export const getSession = cache(async (): Promise<Session | null> => {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    if (!token)
        return null;
    const claims = decode(token);
    if (!claims)
        return null;
    const response = await fetch(`${process.env.API_URL ?? "https://assignment2.swafe.dk"}/api/WorkoutPrograms`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
    });
    await response.body?.cancel();
    if (response.status === 401 || response.status === 403)
        return null;
    if (!response.ok)
        throw new Error("Could not validate session");
    return {
        token,
        userId: Number(claims.UserId),
        role: claims.Role,
        name: claims.Name,
    };
});
export async function verifySession(...roles: Role[]): Promise<Session> {
    const session = await getSession();
    if (!session)
        redirect("/login");
    if (roles.length > 0 && !roles.includes(session.role))
        redirect("/");
    return session;
}
