import { NextResponse } from 'next/server';
import { getUserAndRole } from '../../../../lib/supabase/server';
export const dynamic = 'force-dynamic';
const fields = ['name','category','price','stock','description','image','status'];
function pick(body) { const values = Object.fromEntries(fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])); if (values.stock !== undefined) { values.stock = Number(values.stock || 0); values.available = values.stock > 0; } if (values.price !== undefined) values.price = Number(values.price); return values; }
export async function GET() {
  try { const { supabase } = await getUserAndRole(); const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false }); if (error) throw error; return NextResponse.json(data); }
  catch (error) { return NextResponse.json({ error: error.message || 'Could not load products' }, { status: 503 }); }
}
export async function POST(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const body = await request.json(); if (!body.name || !Number.isFinite(Number(body.price))) return NextResponse.json({ error: 'Name and a valid price are required.' }, { status: 400 });
  const { data, error } = await supabase.from('products').insert({ ...pick(body), status: body.status || 'draft', created_by: user.id }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 }); return NextResponse.json(data, { status: 201 });
}
export async function PUT(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const body = await request.json(); if (!body.id) return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
  const { data, error } = await supabase.from('products').update(pick(body)).eq('id', body.id).select().maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 }); if (!data) return NextResponse.json({ error: 'Product not found.' }, { status: 404 }); return NextResponse.json(data);
}
export async function DELETE(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const id = new URL(request.url).searchParams.get('id'); if (!id) return NextResponse.json({ error: 'Product id is required.' }, { status: 400 });
  const { error, count } = await supabase.from('products').delete({ count: 'exact' }).eq('id', id); if (error) return NextResponse.json({ error: error.message }, { status: 400 }); if (!count) return NextResponse.json({ error: 'Product not found.' }, { status: 404 }); return NextResponse.json({ ok: true });
}
