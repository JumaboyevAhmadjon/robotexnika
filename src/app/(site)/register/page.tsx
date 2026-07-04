import { RegisterForm } from "./register-form";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6 py-8">
      <h1 className="text-xl font-semibold text-gray-900">Ro&apos;yxatdan o&apos;tish</h1>
      <RegisterForm redirectTo={redirect} />
    </div>
  );
}
