import NavBar from "@/app/Components/NavBar";
import CreateChallengeForm from "@/app/challenge-form/Components/CreateChallengeForm";
import { getChallenge } from "@/app/actions/challengeActions";
import { notFound } from "next/navigation";

export default async function ChallengeFormEdit({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const challenge = await getChallenge(id);

    if (!challenge) {
        notFound();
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
