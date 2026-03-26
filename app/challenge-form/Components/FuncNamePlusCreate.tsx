import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Controller, useFormContext } from "react-hook-form"
import z from "zod"
import { challengeFormSchema } from "@/app/forms/ChallengeFormSchema"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"

export default function FuncNamePlusCreate () {
    const {
        control,
        formState: {errors}
    } = useFormContext<z.infer<typeof challengeFormSchema>>()

    return (
        <div>
            <FieldGroup>
                <div className="flex justify-between">
                    <FieldLabel htmlFor="code.functionName" className="">Function *</FieldLabel>
                    <button type="submit" className="px-3 h-8 bg-cla-primary rounded-sm cursor-pointer text-white">
                        Create
                    </button>
                </div>
                <Controller
                    name="code.functionName"
                    control={control}
                    render={({ field, fieldState }) =>(
                        <Field data-invalid={fieldState.invalid}>
                            <Input 
                                {...field}
                                type="text"
                                aria-invalid={fieldState.invalid}
                                placeholder="Function Name"
                                className=""
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]}/>
                            )}

                        </Field>
                        
                    )}
                />
                
            </FieldGroup>
        </div>
    )
}