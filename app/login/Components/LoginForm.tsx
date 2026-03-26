"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import useAuthStore from '../../Stores/useAuthStore';
import { SubmitHandler, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginInFormData } from '../../forms/loginSchema';


export default function LoginForm () {
    const toggleAuthUser = useAuthStore((state) => state.toggleAuthUser);
    const setActiveUser = useAuthStore((state) => state.setActiveUser);
    const setToken = useAuthStore((state) => state.setToken);
    const router = useRouter();

    const { register, handleSubmit, formState: { errors } } = useForm<LoginInFormData>({resolver: zodResolver(loginSchema)})
    const onSubmit: SubmitHandler<LoginInFormData> = async (data) => {
        try {
            const res = await fetch('/api/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (res.ok) {
                const resData = await res.json();
                const token = resData.token;
                
                if (token) {
                    Cookies.set('token', token, { expires: 7 });
                    setToken(token);
                }
                
                toggleAuthUser();
                setActiveUser(resData.user || { email: data.email });
                
                router.push('/');
            } else {
                const errorData = await res.json();
                console.error("Login failed:", errorData);
                // Optionally show error to user
            }
        } catch (error) {
            console.error("Error logging in:", error);
        }
    };

    return (
        <div className=" bg-white p-8 rounded-xl drop-shadow-xl font-noto">
            <h3 className="text-center text-2xl text-cla-primary">Join Coders Now!</h3>
            <form action="" className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
                <input
                    {...register('email')}
                    type="email"
                    name="email"
                    placeholder="Email" 
                    className="bg-cla-main-body p-3 font-noto text-white w-96 h-12 text-sm rounded-lg mt-4"
                />
                {errors.email && (<p className="text-red-500 text-sm px-4">{errors.email.message}</p>)}
                <input
                {...register('password')}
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
            <p className="text-center text-black">New to CodeCLA? <Link href='/signup' className="text-cla-primary">Signup</Link></p>
        </div>
    )
}