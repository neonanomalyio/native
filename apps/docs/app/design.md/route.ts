import { designMd } from "@/lib/design-md";

export const dynamic = "force-static";

export function GET() {
  return new Response(designMd(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
