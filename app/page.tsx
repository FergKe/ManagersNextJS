import Image from "next/image";
import NavBar from "./Components/NavBar";
import ChallengesList from "./Components/ChallengesList";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="bg-cla-white flex flex-col h-dvh overflow-hidden ">
      <NavBar />
      <section className="px-8 mt-4 h-full min-h-0 font-noto">
        <p className="text-2xl font-bold mb-3">
          Your Challenges
        </p>
        <Link  href="/challenge-form" className="inline-flex items-center px-3 h-8 bg-cla-primary mb-4 rounded-sm cursor-pointer text-white">
          New Challenge
        </Link>
        <ChallengesList />
      </section>
      
    </main>
  );
}
