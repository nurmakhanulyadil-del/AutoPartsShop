import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  if ((session.user as any).role !== "ADMIN") {
    redirect("/");
  }

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-3xl font-bold">
        Admin Panel
      </h1>

      <p className="mt-4">
        Добро пожаловать, {session.user.name}
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold">
            📦 Товары
          </h2>
          <p>
            Добавление и изменение запчастей
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold">
            🗂 Категории
          </h2>
          <p>
            Управление категориями товаров
          </p>
        </div>

        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold">
            👤 Пользователь
          </h2>
          <p>
            Администратор
          </p>
        </div>

      </div>
    </main>
  );
}
