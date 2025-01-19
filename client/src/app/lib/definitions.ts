import { z } from 'zod'
 
export const SignupFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
  password: z
    .string()
    .min(8, { message: 'Be at least 8 characters long' })
    .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
    .regex(/[0-9]/, { message: 'Contain at least one number.' })
    .regex(/[^a-zA-Z0-9]/, {
      message: 'Contain at least one special character.',
    })
    .trim(),
  confirmPassword: z.string()
})

export const SigninFormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
  password: z.string().trim(),
})
 
export type FormState =
  | {
      errors: {
        email?: string[]
        password?: string[]
        confirmPassword?: string[]
        server?: string[]
      }
    }
  | { message: string }
  | undefined

export interface Message {
  content: string;
  ai: boolean;
  file?: File;
}

export interface ThreadNoId {
  name: string;
  messages: Message[];
}

export interface ThreadLight {
  id: string;
  name: string;
}
  
export interface Thread extends ThreadLight {
  messages: Message[];
}