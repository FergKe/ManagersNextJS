import NavBar from "@/app/Components/NavBar";
import ProfileForm from "./ProfileForm";

export default function ProfilePage() {
    return (
        <main className="bg-cla-white flex flex-col h-dvh overflow-hidden ">
            <NavBar />
            <section className="px-8 mt-4 h-full min-h-0 font-noto">
                <p className="text-2xl font-bold mb-3">Update Profile</p>
                <ProfileForm />
            </section>
        </main>
    );
}
