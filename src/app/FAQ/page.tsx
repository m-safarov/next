import type { Metadata } from "next"
import FaqHeader from "../../components/faq/FaqHeader"
import FaqList from "../../components/faq/FaqList"
import FaqContact from "../../components/faq/FaqContact"

export const metadata: Metadata = {
  title: "Саволҳои маъмул",
  description: "Ҷавобҳо ба саволҳои маъмул дар бораи қаҳвахонаи Саҳар.",
}

export default function Faq() {
  return (
    <div>
      <FaqHeader />
      <FaqList />
      <FaqContact />
    </div>
  )
}
