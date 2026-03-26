import { create } from "zustand";

type User = {
    firstName: string;
    lastName: string;
    password: string;
    email: string;
}

type SignUpStore = {
    users: User[];
    authorised: boolean;
    createUser: (newUser: User) => void;

}

const useSignUpStore = create<SignUpStore>((set) => ({
    users:[],

    authorised: false,

    createUser: (newUser) => 
        set((state) => ({
            users: [...state.users, newUser]
        })),
    
}));

export default useSignUpStore;