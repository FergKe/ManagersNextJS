"use client"

import Link from "next/link";
import { signUpSchema, SignUpFormData } from '../../forms/signUpSchema';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

export default function SignUpForm () {
    const router = useRouter();

    const { register, handleSubmit, formState: { errors } } = useForm<SignUpFormData>({resolver: zodResolver(signUpSchema)});
    const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {
        try {
            const res = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                router.push('/login');
            } else {
                const errorData = await res.json();
                console.error("Signup failed:", errorData);
            }
        } catch (error) {
            console.error("Error signing up:", error);
        }
    }

    return (
        <div className=" bg-white p-8 rounded-xl drop-shadow-xl font-noto">
            <h3 className="text-center text-2xl text-cla-primary ">Join Coders Now!</h3>
            <form action="" className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
                <input
                    {...register("firstName")}
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    className="bg-cla-main-body p-3 font-noto text-white w-96 h-12 text-sm rounded-lg mt-5"
                />
                {errors.firstName && (<p className="text-red-500 text-sm px-4">{errors.firstName.message}</p>)}
                <input
                    {...register("lastName")}
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    className="bg-cla-main-body p-3 font-noto text-white w-96 h-12 text-sm rounded-lg mt-4"
                />
                {errors.lastName && (<p className="text-red-500 text-sm px-4">{errors.lastName.message}</p>)}
                <input
                    {...register("email")}
                    type="email"
                    name="email"
                    placeholder="Email" 
                    className="bg-cla-main-body p-3 font-noto text-white w-96 h-12 text-sm rounded-lg mt-4"
                />
                {errors.email && (<p className="text-red-500 text-sm px-4">{errors.email.message}</p>)}
                <input
                    {...register("password")}
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="bg-cla-main-body p-3 font-noto text-white w-96 h-12 text-sm rounded-lg mt-4"
                />
                {errors.password && (<p className="text-red-500 text-sm px-4">{errors.password.message}</p>)}
                <button 
                    type="submit"
                    className="bg-blue-500 h-12 rounded-lg text-white mt-4"
                >
                    Sign Up
                </button>
            </form>
            <p className="text-center text-black">Already have an Account? <Link href='/login' className="text-cla-primary">Login</Link></p>
        </div>
    )
}