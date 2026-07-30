import { db } from "@/lib/db";
import { redirect } from "next/navigation";

async function createProduct(formData: FormData) {
  "use server";

  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const price = Number(formData.get("price"));
  const stock = Number(formData.get("stock"));
  const brand = formData.get("brand") as string;
  const partNumber = formData.get("partNumber") as string;
  const categoryId = formData.get("categoryId") as string;


  await db.product.create({
    data: {
      name,
      slug: name.toLowerCase().replaceAll(" ", "-"),
      description,
      price,
      stock,
      brand,
      partNumber,
      categoryId,
    },
  });


  redirect("/admin/products");
}



export default async function NewProductPage() {

  const categories = await db.category.findMany();


  return (
    <main className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Добавить товар
      </h1>


      <form
        action={createProduct}
        className="max-w-xl space-y-4"
      >

        <input
          name="name"
          placeholder="Название"
          className="border p-3 w-full"
        />


        <textarea
          name="description"
          placeholder="Описание"
          className="border p-3 w-full"
        />


        <input
          name="price"
          placeholder="Цена"
          type="number"
          className="border p-3 w-full"
        />


        <input
          name="stock"
          placeholder="Количество"
          type="number"
          className="border p-3 w-full"
        />


        <input
          name="brand"
          placeholder="Бренд"
          className="border p-3 w-full"
        />


        <input
          name="partNumber"
          placeholder="Артикул"
          className="border p-3 w-full"
        />


        <select
          name="categoryId"
          className="border p-3 w-full"
        >

          {categories.map((category)=>(
            <option 
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}

        </select>


        <button
          className="bg-black text-white px-6 py-3 rounded"
        >
          Создать товар
        </button>


      </form>

    </main>
  );
}
