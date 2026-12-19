// The server-component counterpart of useT().
import { getContent } from "@/lib/content";
import { replaceText } from "@/lib/replace-text";

export async function getT() {
  const { text } = await getContent("pages");
  return <V,>(value: V) => replaceText(text, value);
}
