import codingPic from "../../public/coding.png";
import SignUpForm from "./Components/SignUpForm";
import Image from "next/image";

export default function SignUp () {

    return (
        <section className="flex flex-row w-screen h-screen">
            <div id="logo-side" className="bg-cla-main-body w-1/2 h-full flex justify-center items-center">
                <Image src={codingPic} alt="coding.png" className="relative w-80" />
            </div>
            <div className="bg-cla-white w-1/2 flex items-center justify-center">
                <SignUpForm />
            </div>
        </section>
    )

}