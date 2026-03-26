"use client"

import { DropdownMenuTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { FieldLabel } from "@/components/ui/field";
import { useSettingsStore } from "@/app/Stores/useSettingsStore";

export default function DropDowns () {
    const { language, fontSize, setLanguage, setFontSize } = useSettingsStore();

    return (
        <div className="flex justify-between mb-4">
            <FieldLabel htmlFor="code">Code *</FieldLabel>
            <div className="flex gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="h-8 px-3 rounded-sm border border-slate-100 cursor-pointer">
                            Language: {language === "js" ? "Javascript" : "Python"}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="start">
                        <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => setLanguage("js")}>Javascript</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage("py")}>Python</DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="h-8 px-3 rounded-sm border border-slate-100 cursor-pointer">
                            Font size: {fontSize}
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="start">
                        <DropdownMenuGroup>
                            <DropdownMenuItem onClick={() => setFontSize(14)}>Font size: 14</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFontSize(16)}>Font size: 16</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setFontSize(18)}>Font size: 18</DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

            </div>

        </div>
    )
}