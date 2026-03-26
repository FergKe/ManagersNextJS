"use client";

import { use } from "react";
import NavBar from "@/app/Components/NavBar";
import CreateChallengeForm from "@/app/challenge-form/Components/CreateChallengeForm";
import { useGetChallengeByIdQuery } from "@/app/Stores/api/gqlApi";
import { notFound } from "next/navigation";

export default function ChallengeFormEdit({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { data: challenge, isLoading, error } = useGetChallengeByIdQuery(id);

    if (isLoading) return <div className="p-4 text-center">Loading challenge...</div>;

    if (error || !challenge) {
        return <div className="p-4 text-center">Challenge not found</div>;
    }

    return (
        <main>
            <NavBar />
            
            <section className="px-8 mt-4 h-full min-h-0 font-noto">
                <p className="text-2xl font-bold mb-4">
                    Edit Challenge
                </p>
                <CreateChallengeForm initialData={challenge} />
            </section>
        </main>
    );
}
