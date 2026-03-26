import { z } from 'zod';

export const signUpSchema = z.object({
    firstName: z.string().min(1, "Invalid input"),
    lastName: z.string().min(1, "Invalid input"),
    email: z.email("Invalid email"),
    password: z.string().min(8, "Password must be longer than 8 characters").max(16, "Password must not be longer than 16 characters")
})

export type SignUpFormData = z.infer<typeof signUpSchema>;