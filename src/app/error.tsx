"use client"

export default function ErrorPage() {
  return (
    <div role="alert">
      <p>Не удалось выполнить запрос. Проверьте подключение к серверу.</p>
      <button className="secondary mt-4" onClick={() => window.location.reload()}>
        Обновить страницу
      </button>
    </div>
  )
}
