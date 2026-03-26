import {z} from "zod";

export const challengeFormSchema = z.object({
    title: z
        .string()
        .min(5, "Title must be at least 5 characters.")
        .max(50, "Title must be at most 50 characters."),
    category: z
        .string()
        .min(5, "Category must be at least 5 characters.")
        .max(50, "Category must be at most 50 characters."),
    description: z
        .string()
        .min(5, "Description must be at least 5 characters.")
        .max(200, "Description must be at most 50 characters."),
    level: z
        .enum(["easy", "medium", "hard"], "Level must be signed"),
    code: z
        .object({
            functionName: z
                .string()
                .min(5, "Function Name must bet at least 5 characters")
                .max(50, "Function Name must be at most 50 characters."),
            codeString: z
                .string()
                .min(5, "Your code must bet at least 5 characters")
                .max(200, "Your code Name must be at most 50 characters.")
        }),
    tests:z
        .array(z.object({
            testType: z
                .enum(["number", "string"] as const, { message : "Type must be picked"}),
            testName: z
                .string()
                .min(5, "Test Name must bet at least 5 characters")
                .max(50, "Test Name must be at most 50 characters."),
            testValue: z
                .coerce.number({message: "Must be selected"}),
            testOutput: z
                .coerce.number({message: "Must be selected"}),
            testWeight: z
                .coerce.number({message: "Must be selected"}),
            
        }))
})

export type ChallengeFormData = z.infer<typeof challengeFormSchema>;