import { NextResponse } from 'next/server';
import { getUserAndRole } from '../../../../lib/supabase/server';
export const dynamic = 'force-dynamic';
const fields = ['title','date','location','description','image','tickets','status'];
function pick(body) { return Object.fromEntries(fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])); }
export async function GET() {
  try { const { supabase } = await getUserAndRole(); const { data, error } = await supabase.from('events').select('*').order('date', { ascending: true }); if (error) throw error; return NextResponse.json(data); }
  catch (error) { return NextResponse.json({ error: error.message || 'Could not load events' }, { status: 503 }); }
}
export async function POST(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const body = await request.json(); if (!body.title || !body.date || !body.location) return NextResponse.json({ error: 'Title, date, and location are required.' }, { status: 400 });
  const { data, error } = await supabase.from('events').insert({ ...pick(body), status: body.status || 'draft', created_by: user.id }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 }); return NextResponse.json(data, { status: 201 });
}
export async function PUT(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const body = await request.json(); if (!body.id) return NextResponse.json({ error: 'Event id is required.' }, { status: 400 });
  const { data, error } = await supabase.from('events').update(pick(body)).eq('id', body.id).select().maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 }); if (!data) return NextResponse.json({ error: 'Event not found.' }, { status: 404 }); return NextResponse.json(data);
}
export async function DELETE(request) {
  const { supabase, user, role } = await getUserAndRole(); if (!user || role !== 'admin') return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  const id = new URL(request.url).searchParams.get('id'); if (!id) return NextResponse.json({ error: 'Event id is required.' }, { status: 400 });
  const { error, count } = await supabase.from('events').delete({ count: 'exact' }).eq('id', id); if (error) return NextResponse.json({ error: error.message }, { status: 400 }); if (!count) return NextResponse.json({ error: 'Event not found.' }, { status: 404 }); return NextResponse.json({ ok: true });
}
