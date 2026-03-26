import { create } from 'zustand';

type SettingsStore = {
    language: "js" | "py";
    fontSize: number;
    setLanguage: (lang: "js" | "py") => void;
    setFontSize: (size: number) => void;
};

export const useSettingsStore = create<SettingsStore>((set) => ({
    language: "js",
    fontSize: 14,
    setLanguage: (lang) => set({ language: lang }),
    setFontSize: (size) => set({ fontSize: size }),
}));
