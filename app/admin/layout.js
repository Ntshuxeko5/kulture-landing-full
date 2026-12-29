import '../globals.css';
import Link from 'next/link';

export const metadata = { title: 'Kultur Studio — Admin', description: 'Kultur content studio' };
export default function AdminLayout({ children }) {
  return <div className="admin-shell"><header><Link href="/admin" className="brand">kultur<i>.</i> <span style={{fontSize:11,fontWeight:400,letterSpacing:'.12em'}}>STUDIO</span></Link><nav className="flex gap-5 text-sm"><Link href="/admin">Overview</Link><Link href="/admin/content">Catalog</Link><Link href="/account">Account</Link><Link href="/">View site ↗</Link></nav></header><main>{children}</main></div>;
}
