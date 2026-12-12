import { cookies } from "next/headers"
import { getOrders } from "../../server/user.server.actions"
import Tickets from "./Tickets"

export default async function OrdersPage() {
  const theme = (await cookies()).get("theme")?.value || "dark"
  const orders = await getOrders()
  return <Tickets initial={orders} theme={theme} initialTime={new Date().getTime()}/>
}
