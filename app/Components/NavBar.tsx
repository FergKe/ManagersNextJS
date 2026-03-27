import Link from "next/link";

export default function NavBar () {

    return (
        <nav className="flex flex-row justify-between items-center px-8 bg-slate-200 h-12 font-noto">
            <div className="flex gap-4 items-center">
                <Link href="/" className="font-bold cursor-pointer hover:underline text-black">
                    Challenges
                </Link>
                <Link href="/profile" className="font-bold cursor-pointer hover:underline text-black">
                    Profile
                </Link>
            </div>

            <button className="bg-cla-primary px-4 h-8 text-white rounded-sm cursor-pointer hover:bg-cla-primary/90">
                Logout
            </button>
        </nav>
    );
};