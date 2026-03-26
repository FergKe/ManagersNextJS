import { FaPlus } from "react-icons/fa6"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue, SelectLabel, SelectItem } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Controller, useFormContext } from "react-hook-form"
import z from "zod"
import { ChallengeFormData, challengeFormSchema } from "@/app/forms/ChallengeFormSchema"
import { BsTrashFill } from "react-icons/bs"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
type TestComponentProps = {
    index: number;
    remove: (index: number) => void;
};

export default function TestComponent ({ index, remove }: TestComponentProps) {
    const {
        control,
        formState: {errors}
    } = useFormContext<z.infer<typeof challengeFormSchema>>()

    return (
        <div>
            <div className="flex gap-2 border-slate-100 border-2 px-2 py-2 rounded-sm items-center">
                
                <button type="button" onClick={() => remove(index)} className="bg-red-500 h-8 px-2 rounded-sm cursor-pointer hover:bg-red-600">
                    <BsTrashFill color="white" />
                </button>

                <div className="flex gap-2">
                    <div className="flex gap-2 border-2 border-slate-100 px-2 py-2 rounded-r-sm">
                        <div>
                            <Controller 
                                name={`tests.${index}.testType`}
                                control={control}
                                render={({field , fieldState}) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={`tests.${index}.testType`} className="mb-3">Type</FieldLabel>
                                        <Select
                                            name={field.name}
                                            value={field.value}
                                            onValueChange={field.onChange}
                                        >
                                            <SelectTrigger className="w-full mb-4">
                                                <SelectValue placeholder="Select a type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Types</SelectLabel>
                                                    <SelectItem value="number">Number</SelectItem>
                                                    <SelectItem value="string">String</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            />
                            <Controller
                                name={`tests.${index}.testValue`}
                                control={control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={`tests.${index}.testValue`} className="mb-3">Value</FieldLabel>
                                        <Input
                                            name={field.name}
                                            value={field.value}
                                            onChange={field.onChange}
                                            aria-invalid={fieldState.invalid}
                                            type="number"
                                            placeholder="0"
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}
                            /> 
                        </div>
                        <div>
                            <Controller
                                name={`tests.${index}.testName`}
                                control={control}
                                render={({ field, fieldState}) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={`tests.${index}.testName`} className="mb-3">Name</FieldLabel>
                                        <Input
                                            {...field}
                                            type="text"
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                    </Field>
                                )}
                            /> 
                        </div>
                        
                    </div>
                    <div className="border-2 border-slate-100 px-2 py-2 rounded-sm">
                        <Controller
                            name={`tests.${index}.testOutput`}
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={`tests.${index}.testOutput`} className="mb-3">Output</FieldLabel>
                                    <Input 
                                        type="number"
                                        placeholder="0"
                                        name={field.name}
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </div>
                    <div className="border-2 border-slate-100 px-2 py-2 rounded-sm">
                        <Controller
                            name={`tests.${index}.testWeight`}
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={`tests.${index}.testWeight`} className="mb-3">Weight</FieldLabel>
                                    <Input 
                                        type="number"
                                        placeholder="0"
                                        min={0}
                                        max={1}
                                        step={0.1}
                                        name={field.name}
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}