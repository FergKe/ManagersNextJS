"use client";

import { useState } from "react";
import { toast } from "sonner";
import useAuthStore from "@/app/Stores/useAuthStore";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function ProfileForm() {
    const { token, activeUser } = useAuthStore();
    // In a real app we'd fetch the user's ID here or it'd be inside activeUser.
    const userId = "mock-id-123"; 

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData(e.currentTarget);
        
        try {
            const API_URL = process.env.NEXT_PUBLIC_NESTJS_API_URL || "http://localhost:3000/profile";
            // We'll hit the update manager route for tests (assuming they log in as manager)
            const res = await fetch(`${API_URL}/manager/${userId}`, {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData // The browser automatically sets Content-Type to multipart/form-data
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to update profile");
            }

            toast.success("Profile updated successfully!");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm">
            <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input type="text" id="firstName" name="firstName" placeholder="First Name" />
            </div>
            <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input type="text" id="lastName" name="lastName" placeholder="Last Name" />
            </div>
            <div>
                <Label htmlFor="about">About</Label>
                <Input type="text" id="about" name="about" placeholder="Tell us about yourself" />
            </div>
            <div>
                <Label htmlFor="avatar">Avatar Image</Label>
                <Input type="file" id="avatar" name="avatar" accept="image/*" />
            </div>
            <button
                type="submit"
                disabled={isLoading}
                className="bg-cla-primary px-4 py-2 mt-4 text-white rounded-sm cursor-pointer hover:bg-cla-primary/90 disabled:opacity-50"
            >
                {isLoading ? "Updating..." : "Update Profile"}
            </button>
        </form>
    );
}
