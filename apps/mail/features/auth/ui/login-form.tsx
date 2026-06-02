"use client";

import { Form, FormField } from "@katyusha/form";
import { loginSchema, type LoginSchema } from "../model/schema";
import { useLogin } from "../model/use-login";

export function LoginForm() {
    const mutation = useLogin();

    const handleSubmit = (values: LoginSchema) => {
        mutation.mutate(values);
    };

    return (
        <Form
            schema={loginSchema}
            defaultValues={{ email: "", password: "" }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
        >
            {({ formState }) => (
                <>
                    <FormField
                        name="email"
                        label="email"
                        inputProps={{ type: "email", placeholder: "admin@katyusha.ru" }}
                    />
                    <FormField
                        name="password"
                        label="пароль"
                        inputProps={{ type: "password", placeholder: "••••••••" }}
                    />

                    {mutation.isError && (
                        <p className="text-sm text-red-400">
                            неверный email или пароль
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={formState.isSubmitting || mutation.isPending}
                        className="mt-2 w-full py-4 px-8 text-sm uppercase tracking-[0.15em] border border-[#c8a96e] text-[#c8a96e] transition-colors duration-200 hover:bg-[#c8a96e] hover:text-[#0f0f0f] disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {formState.isSubmitting || mutation.isPending ? "вход..." : "войти"}
                    </button>
                </>
            )}
        </Form>
    );
}
