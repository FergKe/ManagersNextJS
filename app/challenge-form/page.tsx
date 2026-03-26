import NavBar from "@/app/Components/NavBar";
import CreateChallengeForm from "./Components/CreateChallengeForm"



export default function ChallengeForm () {

    return (
        <main>
            <NavBar />
            
            <section className="px-8 mt-4 h-full min-h-0 font-noto">
                <p className="text-2xl font-bold mb-4">
                    Create new challenge
                </p>
                <CreateChallengeForm />

                
            </section>
        </main>
    );
};