import dynamic from "next/dynamic";
const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), { ssr: false });
import { python } from "@codemirror/lang-python"
import { javascript } from "@codemirror/lang-javascript"
import { Controller, useFormContext } from "react-hook-form";
import z from "zod";
import { challengeFormSchema } from "@/app/forms/ChallengeFormSchema";
import { Field, FieldError } from "@/components/ui/field";
import { useSettingsStore } from "@/app/Stores/useSettingsStore";

export default function CodeBox () {
    const {
        control, 
    } = useFormContext<z.infer<typeof challengeFormSchema>>()
    const { language, fontSize } = useSettingsStore();

    return (
        <div style={{ fontSize: `${fontSize}px` }}>
            <Controller
                name="code.codeString"
                control={control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <CodeMirror
                            value={field.value}
                            height="200px"
                            extensions={[language === "js" ? javascript() : python()]}
                            className="mb-4 text-base"
                            style={{ fontSize: `${fontSize}px` }}
                            onChange={(value) => field.onChange(value)}
                        />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                        
                    </Field>
                )}
            />
        </div>
    );
};