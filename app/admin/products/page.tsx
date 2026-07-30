import Link from "next/link";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

async function deleteProduct(formData: FormData) {
  "use server";

  const id = formData.get("id") as string;

  await db.product.delete({
    where: {
      id,
    },
  });

  revalidatePath("/admin/products");
}

export default async function ProductsPage() {
  const products = await db.product.findMany({
    include: {
      category: true,
      images: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          Товары
        </h1>

        <Link
                href="/admin/products/new"
               className="rounded bg-black px-5 py-2 text-white"
              >
          + Добавить товар
       </Link>
      </div>

      <div className="overflow-x-auto">

        <table className="w-full border">

          <thead>

            <tr className="border">

              <th className="p-3 text-left">
                Название
              </th>

              <th className="p-3">
                Бренд
              </th>

              <th className="p-3">
                Цена
              </th>

              <th className="p-3">
                Остаток
              </th>

              <th className="p-3">
                Категория
              </th>

              <th className="p-3">
                Действия
              </th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr
                key={product.id}
                className="border"
              >

                <td className="p-3">
                  {product.name}
                </td>

                <td className="p-3 text-center">
                  {product.brand || "-"}
                </td>

                <td className="p-3 text-center">
                  {product.price.toString()} ₸
                </td>

                <td className="p-3 text-center">
                  {product.stock}
                </td>

                <td className="p-3 text-center">
                  {product.category.name}
                </td>

                <td className="p-3 text-center">

                  <form action={deleteProduct}>

                    <input
                      type="hidden"
                      name="id"
                      value={product.id}
                    />

                    <button
                      type="submit"
                      className="rounded bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                    >
                      🗑 Удалить
                    </button>

                  </form>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </main>
  );
}
