"use server";

import { revalidatePath } from "next/cache";
import { ChallengeType } from "../types/types";

const API_URL = "http://localhost:3000/challenges";

export async function getChallenges(): Promise<ChallengeType[]> {
    try {
        const res = await fetch(API_URL, { cache: 'no-store' });
        if (!res.ok) throw new Error("Failed to fetch challenges");
        return res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function getChallenge(id: string): Promise<ChallengeType | null> {
    try {
        const res = await fetch(`${API_URL}/${id}`, { cache: 'no-store' });
        if (!res.ok) throw new Error("Failed to fetch challenge");
        return res.json();
    } catch (error) {
        console.error(error);
        return null;
    }
}

export async function createChallenge(data: Omit<ChallengeType, "id" | "createdAt">) {
    try {
        const newChallenge = {
            ...data,
            id: Math.random().toString(36).substring(2, 9),
            createdAt: new Date().toISOString().split("T")[0]
        };

        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newChallenge),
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
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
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
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) throw new Error("Failed to delete challenge");
        
        revalidatePath("/");
        return { success: true };
    } catch (error: any) {
        console.error(error);
        return { success: false, error: error.message };
    }
}
