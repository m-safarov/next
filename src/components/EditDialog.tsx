import { revalidatePath } from "next/cache"
import { Pencil } from "lucide-react"

import { SaveDialog } from "@/components/SaveDialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type EditDialogProps = {
  user: {
    id: number
    name: string
    age: number
    status: boolean
  }
}

async function editUser(id: number, formdata: FormData) {
  "use server"

  const user = {
    name: String(formdata.get("name") ?? ""),
    age: Number(formdata.get("age")),
    status: formdata.get("status") === "on",
  }

  const res = await fetch(
    `https://to-dos-api.softclub.tj/api/users/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    }
  )

  if (!res.ok) {
    throw new Error("oshibka edit")
  }

  revalidatePath("/")
}

export function EditDialog({ user }: EditDialogProps) {
  return (
    <SaveDialog
      submitAction={editUser.bind(null, user.id)}
      trigger={
        <Button type="button" variant="outline" className="size-8 p-0 sm:h-10 sm:w-auto sm:px-4">
          <Pencil data-icon="inline-start" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Edit</span>
        </Button>
      }
    >
      <DialogHeader>
        <DialogTitle>Edit user</DialogTitle>
        <DialogDescription className="sr-only">
          Update the name, age, and status for this user.
        </DialogDescription>
      </DialogHeader>

      <FieldGroup>
        <Field>
          <Label htmlFor={`edit-name-${user.id}`}>Name</Label>
          <Input
            id={`edit-name-${user.id}`}
            name="name"
            defaultValue={user.name}
            autoComplete="name"
            minLength={2}
            maxLength={50}
            required
          />
        </Field>
        <Field>
          <Label htmlFor={`edit-age-${user.id}`}>Age</Label>
          <Input
            id={`edit-age-${user.id}`}
            name="age"
            type="number"
            defaultValue={user.age}
            min={1}
            max={120}
            step={1}
            required
          />
        </Field>
        <Field orientation="horizontal">
          <Checkbox
            id={`edit-status-${user.id}`}
            name="status"
            value="on"
            defaultChecked={user.status}
          />
          <Label htmlFor={`edit-status-${user.id}`}>Active user</Label>
        </Field>
      </FieldGroup>

      <DialogFooter>
        <DialogClose
          render={<Button type="button" variant="outline">Cancel</Button>}
        />
        <Button type="submit">Save changes</Button>
      </DialogFooter>
    </SaveDialog>
  )
}
