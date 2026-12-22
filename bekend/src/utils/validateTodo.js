export function validateTodo(data) {
  const { title, status } = data ?? {}

  if (typeof title !== "string" || title.trim().length < 2 || title.length > 100) {
    return "Title must be between 2 and 100 characters"
  }

  if (status !== undefined && typeof status !== "boolean") {
    return "Status must be boolean"
  }

  return null
}
