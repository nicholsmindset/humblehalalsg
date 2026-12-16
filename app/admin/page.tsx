import { redirect } from "next/navigation";

// The content dashboard checks the admin role before reading the schedule.
export default function AdminHome() {
  redirect("/admin/content");
}
