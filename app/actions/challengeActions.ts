"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { ChallengeType } from "../types/types";

const API_URL = process.env.NESTJS_API_URL || "http://localhost:3000/challenges";

async function getAuthHeaders(): Promise<HeadersInit | undefined> {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    return token ? { "Authorization": `Bearer ${token}` } : undefined;
}

export async function getChallenges(): Promise<ChallengeType[]> {
    try {
        const headers = await getAuthHeaders();
        const res = await fetch(API_URL, { cache: 'no-store', headers });
        if (!res.ok) throw new Error("Failed to fetch challenges");
        return res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getChallenge(id: string): Promise<ChallengeType | null> {
    try {
        const headers = await getAuthHeaders();
        const res = await fetch(`${API_URL}/${id}`, { cache: 'no-store', headers });
        if (!res.ok) throw new Error("Failed to fetch challenge");
        return res.json();
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function createChallenge(data: Omit<ChallengeType, "id" | "createdAt">) {
    try {
        const headers = await getAuthHeaders();
        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...headers
            },
            body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Failed to create challenge");
        
        revalidatePath("/");
        revalidatePath("/challenge-form");
        return { success: true, challenge: await res.json() };
    } catch (error: any) {
        console.error(error);
        return { success: false, error: error.message };
    }
}

export async function updateChallenge(id: string, data: Partial<ChallengeType>) {
    try {
        const headers = await getAuthHeaders();
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                ...headers
            },
            body: JSON.stringify(data),
        });

        if (!res.ok) throw new Error("Failed to update challenge");
        
        revalidatePath("/");
        return { success: true, challenge: await res.json() };
    } catch (error: any) {
        console.error(error);
        return { success: false, error: error.message };
    }
}

export async function deleteChallenge(id: string) {
    try {
        const headers = await getAuthHeaders();
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers
        });

        if (!res.ok) throw new Error("Failed to delete challenge");
        
        revalidatePath("/");
        return { success: true };
    } catch (error: any) {
        console.error(error);
        return { success: false, error: error.message };
    }
}
