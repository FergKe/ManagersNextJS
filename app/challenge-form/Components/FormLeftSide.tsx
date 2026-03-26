import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectTrigger, SelectValue, SelectLabel, SelectItem } from "@/components/ui/select";
import dynamic from "next/dynamic";
const SimpleMDE = dynamic(() => import("react-simplemde-editor"), { ssr: false });
import { Controller, useFormContext } from "react-hook-form";
import { Field, FieldLabel, FieldError, FieldGroup } from "@/components/ui/field";
import z from "zod";
import { challengeFormSchema } from "@/app/forms/ChallengeFormSchema";
import { useMemo } from "react";
import { useGetAllCategoriesQuery } from "@/app/Stores/api/gqlApi";


export default function FormLeftSide () {
    const mdeOptions = useMemo(
        () => ({
            placeholder: "Write your description here",
            spellChecker: false,
            status: false
        }), []
    )
    const {
        control,
        formState: { errors }
    } = useFormContext<z.infer<typeof challengeFormSchema>>()

    const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();




    return (
        <div className="w-full px-4">
            <FieldGroup>

                <Controller
                    name="title"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="title" className="">Title *</FieldLabel>
                            <Input
                                {...field}
                                aria-invalid={fieldState.invalid}
                                type="text"
                                id="title"
                                placeholder="Title"
                                className=""
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="category"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <Label htmlFor="category" className="">Category *</Label>
                            <Select
                                name={field.name}
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger
                                    aria-invalid={fieldState.invalid}
                                    id="category"
                                    name="category"
                                    className="w-full"
                                >
                                    <SelectValue placeholder={categoriesLoading ? "Loading..." : "Select a Category"} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Categories</SelectLabel>
                                        {categories.map((cat: string) => (
                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />

                <Controller
                    name="level"
                    control={control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <Label htmlFor="level" className="">Level *</Label>
                            <Select
                                name={field.name}
                                value={field.value}
                                onValueChange={field.onChange}
                            >
                                <SelectTrigger
                                    aria-invalid={fieldState.invalid}
                                    id="level"
                                    name="level"
                                    className="w-full"
                                >
                                    <SelectValue placeholder="Select a Level" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Difficulty</SelectLabel>
                                        <SelectItem value="easy">Easy</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="hard">Hard</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Select>
                        </Field>
                    )}
                />
                <Controller
                    name="description"
                    control={control}
                    render= {({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <Label htmlFor="description" className="">Description*</Label>
                            <SimpleMDE
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                options={mdeOptions}
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                
                />
            </FieldGroup>
        </div>
    )
}