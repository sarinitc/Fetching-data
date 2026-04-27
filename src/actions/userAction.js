"use server"

import { createUserService } from "@/services/userService";
import { revalidateTag } from "next/cache";

export const createUserAction = async (data) => {
    const users = await createUserService();
    return users;
};