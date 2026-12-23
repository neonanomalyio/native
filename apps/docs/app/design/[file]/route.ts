import { designExamples } from "@/lib/design-md";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => designExamples.map(({ file }) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const example = designExamples.find((e) => e.file === file);
  return new Response(example?.text ?? "Not found", {
    status: example ? 200 : 404,
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
