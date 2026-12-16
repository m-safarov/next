import Link from "next/link"
import { ArrowLeft, Shirt } from "lucide-react"
import { notFound } from "next/navigation"
import { getProductById } from "@/src/server/product.server.actions"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProductById(Number(id))

  if (!product) notFound()

  return (
    <div className="detail">
      <Link className="back" href="/"><ArrowLeft size={18} /> Все товары</Link>
      <section className="panel">
        <div className="item">
          <Shirt size={48} />
          <h1>{product.name}<small>ID {product.id}</small></h1>
        </div>
        <dl>
          <dt>Категория</dt><dd>{product.category}</dd>
          <dt>Цвет</dt><dd>{product.color}</dd>
          <dt>Размер</dt><dd>{product.size}</dd>
          <dt>Цена</dt><dd>{product.price} с.</dd>
          <dt>Статус</dt><dd>{product.status ? "Активен" : "Скрыт"}</dd>
        </dl>
      </section>
    </div>
  )
}
