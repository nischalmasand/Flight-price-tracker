import { NextResponse, type NextRequest } from 'next/server';
import { eq } from 'drizzle-orm';
import { db, schema } from '@/lib/db/client';
import { SearchPatch } from '@/lib/validation';
import { getSearch } from '@/lib/data';

export const dynamic = 'force-dynamic';

type RouteContext = { params: Promise<{ id: string }> };

function parseId(idRaw: string): number | null {
  const n = Number(idRaw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function GET(_req: NextRequest, ctx: RouteContext) {
  const { id } = await ctx.params;
  const idNum = parseId(id);
  if (idNum === null) {
    return NextResponse.json({ error: 'invalid id' }, { status: 400 });
  }
  const row = await getSearch(idNum);
  if (!row) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(row);
}

export async function PATCH(req: NextRequest, ctx: RouteContext) {
  const { id } = await ctx.params;
  const idNum = parseId(id);
  if (idNum === null) {
    return NextResponse.json({ error: 'invalid id' }, { status: 400 });
  }
  const body = await req.json().catch(() => null);
  const parsed = SearchPatch.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues },
      { status: 400 },
    );
  }
  const [row] = await db
    .update(schema.searches)
    .set(parsed.data)
    .where(eq(schema.searches.id, idNum))
    .returning();
  if (!row) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(row);
}

export async function DELETE(_req: NextRequest, ctx: RouteContext) {
  const { id } = await ctx.params;
  const idNum = parseId(id);
  if (idNum === null) {
    return NextResponse.json({ error: 'invalid id' }, { status: 400 });
  }
  const [row] = await db
    .delete(schema.searches)
    .where(eq(schema.searches.id, idNum))
    .returning({ id: schema.searches.id });
  if (!row) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
