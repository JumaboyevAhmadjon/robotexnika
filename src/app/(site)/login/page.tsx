import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6 py-8">
      <h1 className="text-xl font-semibold text-gray-900">Tizimga kirish</h1>
      <LoginForm redirectTo={redirect} />
    </div>
  );
}
