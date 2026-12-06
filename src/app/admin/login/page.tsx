import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Acceso" };
export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const usuario = await getSessionUser();
  if (usuario) redirect("/admin");

  const params = await searchParams;
  const destino =
    params.next?.startsWith("/admin") && !params.next.startsWith("//")
      ? params.next
      : "/admin";

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-10">
      <LoginForm next={destino} />
    </main>
  );
}
