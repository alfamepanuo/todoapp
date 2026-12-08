import { SignInForm } from "@/features/auth/sign-in-form";

export default function SignInPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <SignInForm />
    </section>
  );
}
