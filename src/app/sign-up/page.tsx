import { SignUpForm } from "@/features/auth/sign-up-form";

export default function SignUpPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Create an account</h1>
      <SignUpForm />
    </section>
  );
}
