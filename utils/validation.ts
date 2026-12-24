import { z } from "zod";

/**
 * Validation schema for contact form inputs
 */
export const ContactFormSchema = z
    .object({
        name: z.string().min(2).max(50).trim(),
        email: z.string().email().max(100).toLowerCase(),
        message: z.string().min(10).max(1000).trim(),
    })
    .strict();

/**
 * Utility function to validate data against a Zod schema
 */
export async function validateInput<T>(
    schema: z.ZodSchema<T>,
    data: unknown
): Promise<{ success: true; data: T } | { success: false; error: string }> {
    try {
        const validatedData = await schema.parseAsync(data);
        return { success: true, data: validatedData };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                error: error.issues
                    .map((e: z.ZodIssue) => `${e.path.join(".")}: ${e.message}`)
                    .join(", "),
            };
        }
        return { success: false, error: "Invalid input" };
    }
}
