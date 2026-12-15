export function validateUser(data) {
  const { name, age, status } = data ?? {}

  if (typeof name !== "string" || name.trim().length < 2 || name.length > 50) {
    return "Name must be between 2 and 50 characters"
  }

  if (!Number.isInteger(age) || age < 1 || age > 120) {
    return "Age must be between 1 and 120"
  }

  if (status !== undefined && typeof status !== "boolean") {
    return "Status must be boolean"
  }

  return null
}
