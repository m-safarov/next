import { DialogAdd } from "@/components/DialogAdd"
import { getStats, getTodo } from "../server/todo.server.actions"
import { TodoList } from "../type/type"
import Link from "next/link"

export default async function page() {
  const data: TodoList[] = (await getTodo()) || []
  const stats = await getStats()
  return (
    <main className="min-h-screen bg-neutral-100 px-4 py-10">
      <div className="max-w-5xl mx-auto mb-4">
        <DialogAdd key={data[0]?.id ?? "empty"} />
        <div className="bg-amber-100 w-100 text-center mt-[20px]">
              <p className="text-[19px] text-[green] text-shadow-stone-950 font-medium">
                All: {stats.total} · completed: {stats.completed} · active: {stats.active} ·
                overdue: {stats.overdue}
              </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((el) => (
          <div
            key={el.id}
            className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-3">
              {el.images?.length > 0 && (
                <div className="flex gap-2 overflow-x-auto">
                  {el.images.map((img) => (
                    <img
                      key={img.id}
                      src={img.url}
                      className="h-36 w-full min-w-36 object-cover rounded-lg bg-neutral-100"
                    />
                  ))}
                </div>
              )}

              <div className="flex items-start justify-between gap-2">
                <Link href={`/todos/${el.id}`}>{el.name}</Link>
                <span
                  className={`shrink-0 text-xs font-medium px-2.5 py-0.5 rounded-full ${
                    el.isCompleted
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {el.isCompleted ? "Active" : "Inactive"}
                </span>
              </div>

              {el.description && <p className="text-sm text-neutral-600">{el.description}</p>}
            </div>


            <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2 text-xs text-neutral-500">
              <span className="truncate">{el.owner?.name || "No owner"}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="capitalize">{el.priority}</span>
                {el.dueDate && <span>{el.dueDate}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
