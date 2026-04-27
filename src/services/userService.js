import { cacheTag } from "next/cache";

export const getAllUser = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/user`, {
        next : {
            tags : ["user"]
        }
    });
    if (!res.ok) {
        throw new Error("sarin is gay");
    }
    const data = await res.json();
    return data;
}

export const createUserService = async (data) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/user`, {
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!res.ok) {
        throw new Error("sarin is gay");
    }

    const users = await res.json();
    return users;
}

