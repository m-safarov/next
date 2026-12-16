import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Shirt, Trash2 } from "lucide-react"
import { DialogAdd } from "@/src/components/DialogAdd"
import { DialogEdit } from "@/src/components/DialogEdit"
import { deleteProduct, getProducts, updateStatus } from "@/src/server/product.server.actions"

export const dynamic = "force-dynamic"

export default async function Home() {
  const products = await getProducts()

  if (!products) return <p role="alert">Не удалось загрузить товары. Проверьте подключение к серверу и обновите страницу.</p>

  return (
    <>
      <div className="toolbar">
        <h1>Товары <span>{products.length}</span></h1>
        <DialogAdd />
      </div>
      <section className="catalog">
        {products.length === 0 && <p className="empty">Добавьте первый товар в каталог.</p>}
        {products.map((el) => (
          <article key={el.id} className="card">
            <Link className="photo" href={`/products/${el.id}`} aria-label={el.name}>
              {el.name === "Футболка Nike" && el.color.toLowerCase() === "black" ? (
                <Image src="/nike-club-black.jpg" alt={el.name} width={936} height={936} />
              ) : (
                <Shirt size={110} strokeWidth={1} />
              )}
            </Link>
            <div className="description">
              <div className="meta">
                <span>{el.category}</span>
                <form action={updateStatus.bind(null, el.id, !el.status)}>
                  <button className="status" role="switch" aria-checked={el.status} aria-label={`Статус: ${el.name}`}>
                    {el.status ? "Активен" : "Скрыт"}
                  </button>
                </form>
              </div>
              <h2><Link href={`/products/${el.id}`}>{el.name}</Link></h2>
              <p className="price">{el.price} сомони</p>
              <dl>
                <dt>Цвет</dt><dd><span className="swatch" style={{ backgroundColor: el.color }} />{el.color}</dd>
                <dt>Размер</dt><dd>{el.size}</dd>
              </dl>
              <div className="actions">
                <Link className="primary" href={`/products/${el.id}`} title="Подробнее">
                  Подробнее <ArrowUpRight size={18} />
                </Link>
                <DialogEdit product={el} />
                <form action={deleteProduct.bind(null, el.id)}>
                  <button className="icon danger" aria-label="Удалить" title="Удалить"><Trash2 /></button>
                </form>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
