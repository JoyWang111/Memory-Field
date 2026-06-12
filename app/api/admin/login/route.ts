import {
  buildAdminSessionCookie,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return Response.json({ success: false }, { status: 503 });
  }

  const body = (await request.json()) as { password?: string };
  const password = body.password ?? "";

  if (!verifyAdminPassword(password)) {
    return Response.json({ success: false }, { status: 401 });
  }

  const token = createAdminSessionToken();
  return Response.json(
    { success: true },
    {
      headers: {
        "Set-Cookie": buildAdminSessionCookie(token),
      },
    }
  );
}
