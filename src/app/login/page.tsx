"use client"

import { PageShell, PageHeader, Box, ActionForm } from "@/src/components/ui/layout"
import { Heading, Text } from "@/src/components/ui/typography"
import { FieldGroup } from "@/src/components/ui/field"
import { Input } from "@/src/components/ui/input"
import { Label } from "@/src/components/ui/label"
import { Badge } from "@/src/components/ui/badge"
import { Decoration } from "@/src/components/ui/Icon"
import { Alert } from "@/src/components/ui/alert"
import Link from "next/link"
import { use, useState } from "react"
import { useFormStatus } from "react-dom"
import { login } from "../../server/user.server.actions"
import { LanguageSelect, useLanguage } from "../../components/Language"
import { Button } from "@/src/components/ui/button"
import styles from "../admin/admin.module.css"

function Submit() {
  const { pending } = useFormStatus()
  const { t } = useLanguage()
  return (
    <Button type="submit" variant="primary" disabled={pending}>
      {pending ? t("Проверяем…", "Санҷиш…", "Checking…") : t("Войти", "Ворид шудан", "Sign in")}
      <Decoration className="fa-solid fa-arrow-right" aria-hidden />
    </Button>
  )
}

export default function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = use(searchParams)
  const { lang, t } = useLanguage()
  const [show, setShow] = useState(false)

  return (
    <PageShell className={styles.login} lang={lang}>
      <PageHeader className={styles.bar}>
        <Link className="brand" href="/"><Decoration aria-hidden />КАДР</Link>
        <LanguageSelect />
      </PageHeader>
      <Box className={styles.scene}>
        <Text><Decoration className="fa-solid fa-location-dot" aria-hidden /> {t("Душанбе", "Душанбе", "Dushanbe")}</Text>
        <Text as="strong">{t("Дюна", "Дюна", "Dune")}</Text>
      </Box>
      <ActionForm action={login} className={styles.signin} autoComplete="off">
        <Badge className={styles.kicker}><Decoration className="fa-solid fa-shield-halved" aria-hidden /> {t("Управление кинотеатром", "Идораи кинотеатр", "Cinema management")}</Badge>
        <Heading>{t("Вход для администратора", "Вуруди маъмур", "Admin sign in")}</Heading>
        <Label>
          {t("Логин", "Номи корбар", "Username")}
          <Input name="code" defaultValue="admin" autoComplete="off" autoCapitalize="none" spellCheck={false} required
            onInput={({ currentTarget }) => {
              if (currentTarget.matches(":autofill") && currentTarget.value.includes("@")) currentTarget.value = "admin"
            }} />
        </Label>
        <FieldGroup className={styles.password}>
          <Label htmlFor="password">{t("Пароль", "Рамз", "Password")}</Label>
          <Input id="password" name="password" type={show ? "text" : "password"} autoComplete="off" required />
          <Button type="button" aria-pressed={show}
            aria-label={show ? t("Скрыть пароль", "Пинҳон кардани рамз", "Hide password") : t("Показать пароль", "Нишон додани рамз", "Show password")}
            onClick={() => setShow(!show)}>
            <Decoration className={show ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} aria-hidden />
          </Button>
        </FieldGroup>
        {error && <Alert>{error === "2"
          ? t("Сервер недоступен. Попробуйте ещё раз.", "Сервер дастнорас аст. Аз нав кӯшиш кунед.", "Server unavailable. Try again.")
          : t("Неверный логин или пароль", "Номи корбар ё рамз нодуруст аст", "Incorrect username or password")}</Alert>}
        <Submit />
        <Link href="/" className={styles.home}><Decoration className="fa-solid fa-arrow-left" aria-hidden /> {t("Вернуться к афише", "Бозгашт ба афиша", "Back to movies")}</Link>
      </ActionForm>
    </PageShell>
  )
}
