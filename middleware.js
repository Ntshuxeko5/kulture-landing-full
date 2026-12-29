import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

export async function middleware(request) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  if (path.startsWith('/admin') && path !== '/admin/login') {
    if (!user) return NextResponse.redirect(new URL('/login?next=/admin', request.url));
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
    if (profile?.role !== 'admin') return NextResponse.redirect(new URL('/account?notice=admin-required', request.url));
  }
  if (path === '/admin/login') return NextResponse.redirect(new URL(user ? '/admin' : '/login?next=/admin', request.url));
  if (path === '/account' && !user) return NextResponse.redirect(new URL('/login?next=/account', request.url));
  return response;
}
export const config = { matcher: ['/admin/:path*', '/account'] };
