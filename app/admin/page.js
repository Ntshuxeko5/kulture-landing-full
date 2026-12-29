"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "../../lib/supabase/client";
export default function AdminHome() {
  const [events, setEvents] = useState([]); const [products, setProducts] = useState([]); const [ready, setReady] = useState(false); const router = useRouter();
  useEffect(() => { Promise.all([fetch('/api/admin/events').then(r=>r.json()),fetch('/api/admin/products').then(r=>r.json())]).then(([e,p])=>{setEvents(e);setProducts(p);setReady(true)}).catch(()=>setReady(true)); }, []);
  async function logout(){await createSupabaseBrowserClient().auth.signOut();router.push('/login');router.refresh()}
  return <><div className="flex items-end justify-between gap-5 flex-wrap"><div><p className="eyebrow">Kultur Studio / Overview</p><h1>Good work<br/>starts here.</h1></div><button className="admin-button" onClick={logout}>Sign out</button></div><p className="muted">Your live events and clothing catalog, in one place.</p><div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8"><article className="admin-panel"><span className="eyebrow">Calendar</span><h2 className="text-4xl font-semibold">{ready?events.length:'—'}</h2><p className="muted">Events · {events.filter(x=>x.status==='published').length} published</p></article><article className="admin-panel"><span className="eyebrow">Store</span><h2 className="text-4xl font-semibold">{ready?products.length:'—'}</h2><p className="muted">Products · {products.filter(x=>x.status==='published').length} published</p></article></div><Link className="admin-button inline-flex mt-5" href="/admin/content">Manage catalog →</Link></>;
}
