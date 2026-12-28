import { redirect } from "next/navigation";
import { WRAPPED_PATH } from "@/lib/wrapped-config";

export default function WrappedPage() {
  redirect(WRAPPED_PATH);
}
