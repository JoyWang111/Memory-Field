import { isAdminSessionValid } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const isAdmin = await isAdminSessionValid(request);
  return Response.json({ isAdmin });
}
