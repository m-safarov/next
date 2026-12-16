import { Pencil } from "lucide-react"
import { editProduct, type Product } from "../server/product.server.actions"
import { ProductDialog } from "./ProductDialog"

export function DialogEdit({ product }: { product: Product }) {
  return (
    <ProductDialog action={editProduct.bind(null, product.id)} product={product} title="Редактировать товар">
      <Pencil />
    </ProductDialog>
  )
}
