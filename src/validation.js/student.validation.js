import { z } from 'zod';

export const registerStudentScheme = z.object({
    name: z.string()
    .min(2, { message: "Name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),

    email: z.string()
    .email({ message: "Invalid email address" }),

    password: z.string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(50, { message: "Password must be less than 50 characters" }),

    address: z.string()
    .min(5, { message: "Address is required" })
    .max(100, { message: "Address must be less than 100 characters" }),

    faculty: z.string()
    .min(2, { message: "Faculty is required" })
    .max(50, { message: "Faculty must be less than 50 characters" }),

    phone_no: z.string()
    .min(10, { message: "Phone number must be at least 10 digits" })
    .max(15, { message: "Phone number must be less than 15 digits" })
});