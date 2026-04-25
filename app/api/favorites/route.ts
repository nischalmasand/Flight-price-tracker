import { NextResponse, type NextRequest } from 'next/server';
import { db, schema } from '@/lib/db/client';
import { FavoriteInput } from '@/lib/validation';
import { listFavorites } from '@/lib/data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const rows = await listFavorites();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = FavoriteInput.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues },
      { status: 400 },
    );
  }
  const [row] = await db
    .insert(schema.favoriteFlights)
    .values(parsed.data)
    .returning();
  return NextResponse.json(row, { status: 201 });
}
