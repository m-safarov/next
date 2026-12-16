import { Plus } from "lucide-react"
import { postProduct } from "../server/product.server.actions"
import { ProductDialog } from "./ProductDialog"

export function DialogAdd() {
  return (
    <ProductDialog action={postProduct} title="Новый товар">
      <Plus size={18} /> Добавить товар
    </ProductDialog>
  )
}
