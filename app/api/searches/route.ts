import { NextResponse, type NextRequest } from 'next/server';
import { desc } from 'drizzle-orm';
import { db, schema } from '@/lib/db/client';
import { SearchInput } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const rows = await db
    .select()
    .from(schema.searches)
    .orderBy(desc(schema.searches.createdAt));
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = SearchInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues },
      { status: 400 },
    );
  }

  const [row] = await db
    .insert(schema.searches)
    .values(parsed.data)
    .returning();
  return NextResponse.json(row, { status: 201 });
}
