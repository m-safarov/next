import { revalidatePath } from "next/cache"
import { Plus } from "lucide-react"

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

async function addUser(formdata: FormData) {
  "use server"

  const user = {
    name: String(formdata.get("name") ?? ""),
    age: Number(formdata.get("age")),
    status: formdata.get("status") === "on",
  }

  const res = await fetch("https://to-dos-api.softclub.tj/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  })

  if (!res.ok) {
    throw new Error("oshibka add")
  }

  revalidatePath("/")
}

export function AddDialog() {
  return (
    <SaveDialog
      submitAction={addUser}
      trigger={
        <Button type="button">
          <Plus data-icon="inline-start" aria-hidden="true" />
          Add user
        </Button>
      }
    >
      <DialogHeader>
        <DialogTitle>Add user</DialogTitle>
        <DialogDescription className="sr-only">
          Enter a name, age, and status for the new user.
        </DialogDescription>
      </DialogHeader>

      <FieldGroup>
        <Field>
          <Label htmlFor="add-name">Name</Label>
          <Input
            id="add-name"
            name="name"
            placeholder="Full name"
            autoComplete="name"
            minLength={2}
            maxLength={50}
            required
          />
        </Field>
        <Field>
          <Label htmlFor="add-age">Age</Label>
          <Input
            id="add-age"
            name="age"
            type="number"
            placeholder="21"
            min={1}
            max={120}
            step={1}
            required
          />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="add-status" name="status" value="on" defaultChecked />
          <Label htmlFor="add-status">Active user</Label>
        </Field>
      </FieldGroup>

      <DialogFooter>
        <DialogClose
          render={<Button type="button" variant="outline">Cancel</Button>}
        />
        <Button type="submit">Add user</Button>
      </DialogFooter>
    </SaveDialog>
  )
}
