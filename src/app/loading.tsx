"use client"

import { PageShell, Box } from "@/src/components/ui/layout"
import { Skeleton } from "@/src/components/ui/skeleton"
import { useLanguage } from "../components/Language"

export default function Loading() {
  const {t} = useLanguage()
  return <PageShell className="frame" role="status" aria-label={t("Загрузка","Боргирӣ","Loading")}>
    <Skeleton className="my-6 h-9 w-32" />
    <Skeleton className="h-96" />
    <Skeleton className="my-8 h-12" />
    <Box className="posters">{[1,2,3,4,5].map(i => <Skeleton key={i} className="aspect-[2/3]" />)}</Box>
  </PageShell>
}
