import type { Metadata } from "next"
import StorySection from "../../components/about/StorySection"
import ValuesSection from "../../components/about/ValuesSection"
import TeamSection from "../../components/about/TeamSection"

export const metadata: Metadata = {
  title: "Дар бораи мо",
  description: "Таърих, арзишҳо ва дастаи қаҳвахонаи Саҳар.",
}

export default function About() {
  return (
    <div>
      <StorySection />
      <ValuesSection />
      <TeamSection />
    </div>
  )
}
