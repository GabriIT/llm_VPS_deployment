"use server";

import {
  SignupFormSchema,
  SigninFormSchema,
  FormState,
} from "@/app/lib/definitions";

import "@/app/lib/envConfig.ts";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

const registerErrors: { [id: string]: string } = {
  ErrInvalidEmailFormat: "Please enter a valid email address.",
  ErrInvalidPasswordFormat: "Password format is incorrect.",
  ErrEmailExists: "This email is already registered.",
};

const loginErrors: { [id: string]: string } = {
  ErrNoAccountEmail: "No account found for this email.",
  ErrWrongPassword: "Incorrect email or password.",
};

const validateEmailErrors: { [id: string]: string } = {
  ErrValidateTokenNotExist: "Token expired, already used or does not exist.",
  ErrValidateTokenExpired: "The validation token has expired.",
};

const BACKEND_URL = process.env.BACKEND_URL!;

type CustomError = {
  email?: string[];
  password?: string[];
  confirmPassword?: string[];
  server?: string[];
};
function customError({
  email,
  password,
  confirmPassword,
  server,
}: CustomError) {
  return {
    errors: { email, password, confirmPassword, server },
    message: undefined,
  };
}

function customMessage(message: string) {
  return {
    errors: {
      email: undefined,
      password: undefined,
      confirmPassword: undefined,
      server: undefined,
    },
    message: message,
  };
}

function addCookiesToResponse(cookies: string[], cookieStore: ReadonlyRequestCookies) {
  if (cookies) {
    cookies.forEach((rawCookie) => {
      // Parse the cookie string
      const cookieParts = rawCookie.split(";").map((part) => part.trim());
      const [nameValuePair, ...attributes] = cookieParts;
      const [cookieName, cookieValue] = nameValuePair.split("=");

      // Use the Next.js `cookies` API to set the cookie
      cookieStore.set(cookieName, cookieValue, {
        path: "/",
        httpOnly: attributes.includes("HttpOnly"),
        secure: attributes.includes("Secure"),
        maxAge: parseInt(
          attributes
            .find((attr) => attr.startsWith("Max-Age="))
            ?.split("=")[1] || "0",
          10
        ),
      });
    });
  }
}

export async function register(state: FormState, formData: FormData) {
  // Comes from NextJS documentation https://nextjs.org/docs/app/building-your-application/authentication

  // Validate form fields on client side
  const validatedFields = SignupFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirm-password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return customError(validatedFields.error.flatten().fieldErrors);
  }

  if (validatedFields.data.password != validatedFields.data.confirmPassword) {
    return customError({ confirmPassword: ["Passwords do not match."] });
  }

  const cookieStore = await cookies();

  const response = await fetch(`${BACKEND_URL}/auth/register`, {
    method: "POST",
    headers: { Cookie: cookieStore.toString() },
    credentials: "include",
    body: JSON.stringify({
      email: validatedFields.data.email,
      password: validatedFields.data.password,
    }),
  });

  if (response.ok) {
    addCookiesToResponse(response.headers.getSetCookie(), cookieStore);
    return customMessage("Registered user with success!")
  } else {
    const errorData = await response.json();
    const errorMessage =
      (errorData.message as string) || "Undefined Server Error.";
    const errorType = (errorData.error as string) || "UnknownType";

    if (errorType in registerErrors) {
      return customError({ server: [registerErrors[errorType]] });
    } else {
      throw new Error(`Server failed with error ${errorType}: ${errorMessage}`);
    }
  }
}

export async function signin(state: FormState, formData: FormData) {
  // Validate form email on client side
  const validatedFields = SigninFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return customError(validatedFields.error.flatten().fieldErrors);
  }

  const cookieStore = await cookies();

  const response = await fetch(`${BACKEND_URL}/auth/login`, {
    method: "POST",
    headers: { Cookie: cookieStore.toString() },
    credentials: "include",
    body: JSON.stringify({
      email: validatedFields.data.email,
      password: validatedFields.data.password,
    }),
  });

  if (response.ok) {
    addCookiesToResponse(response.headers.getSetCookie(), cookieStore);
    return customMessage("Successful login!");
  } else {
    const errorData = await response.json();
    const errorMessage =
      (errorData.message as string) || "Undefined Server Error.";
    const errorType = (errorData.error as string) || "UnknownType";

    if (errorType in loginErrors) {
      return customError({ server: [loginErrors[errorType]] });
    } else {
      throw new Error(`Server failed with error ${errorType}: ${errorMessage}`);
    }
  }
}

export async function validateEmail(token: string) {
  const cookieStore = await cookies();

  const response = await fetch(`${BACKEND_URL}/auth/email/validate`, {
    method: "POST",
    headers: { Cookie: cookieStore.toString() },
    credentials: "include",
    body: JSON.stringify({ token }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    const errorMessage =
      (errorData.message as string) || "Undefined Server Error.";
    const errorType = (errorData.error as string) || "UnknownType";

    if (errorType in validateEmailErrors) {
      return { error: validateEmailErrors[errorType] };
    } else {
      throw new Error(`Server failed with error ${errorType}: ${errorMessage}`);
    }
  }
}

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete("session");

  redirect("/login");
}
