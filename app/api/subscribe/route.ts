export function POST() {
  return Response.json({ ok: false, error: "Signups are closed." }, { status: 410 });
}
