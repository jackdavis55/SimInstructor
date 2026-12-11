import { redirect } from "next/navigation";
import { articlePath } from "@/lib/article";

export default function Home() {
  redirect(articlePath);
}
