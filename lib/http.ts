export const json = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// refuse cross-site posts
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  return !!origin && new URL(origin).host === request.headers.get('host');
}
export const clientIp = (request: Request) =>
  request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
