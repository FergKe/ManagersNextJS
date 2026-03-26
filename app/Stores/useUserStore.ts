import { create } from 'zustand';

type user = {
    firstName: string;
    lastName: string;
    password: string;
    email: string;
};

type UserStore = {
    user: user;
    setUser: (userData: user) => void;
}

const useUserStore = create<UserStore>((set) => ({
    user: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    },

    setUser: (userData) => 
        set({
            user: userData,
        }),
}))

export default useUserStore;