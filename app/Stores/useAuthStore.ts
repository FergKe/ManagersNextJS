import { create } from 'zustand';

type ActiveUser = {
    firstName: string;
    lastName: string;
    password: string;
    email: string;
};

type authStore = {
    activeUser: ActiveUser;
    toggleAuthUser: () => void;
    isAuthorised: boolean;
    setActiveUser: (user: Partial<ActiveUser>) => void;
}

const useAuthStore = create<authStore>((set) => ({
    isAuthorised: false,

    toggleAuthUser: () => set((state) => ({isAuthorised: !state.isAuthorised})),

    activeUser: {
        firstName: "",
        lastName: "",
        password: "",
        email: ""
    },
    
    setActiveUser: (user) => 
        set((state) => ({
            activeUser: {...state.activeUser, ...user}
    }))

}))

export default useAuthStore