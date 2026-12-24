import { generateLlms } from '@/lib/llms-generator';

export const revalidate = 300;
export const dynamic = 'force-static';

export async function GET() {
  return new Response(await generateLlms(false), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
