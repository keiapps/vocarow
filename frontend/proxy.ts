import { NextResponse, type NextRequest } from 'next/server';

import { updateSession } from '@/lib/supabase/proxy';

export const proxy = async (request: NextRequest) => {
  const response = await updateSession(request);
  const pathname = request.nextUrl.pathname;

  // public paths
  const isPublic = pathname === '/' || pathname.startsWith('/auth');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user = (request as any).supabase?.user;

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth';
    return NextResponse.redirect(url);
  }

  return response;
};

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - manifest.webmanifest (PWA manifest, which browsers fetch without the session)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
