import { requirePermission, requireUser } from "@/lib/rbac";
import { fetchPeoplePhoto, peoplePhotoKey, photosConfigured } from "@/services/people/photo";

/**
 * A Review employee's profile photo, from ONEVIEW People's storage. Any
 * signed-in user can view photos, as in People; the storage object itself is
 * never publicly addressable. `?size=full` returns the original.
 */
export async function GET(req: Request, ctx: { params: Promise<{ employeeId: string }> }) {
  const params = new URL(req.url).searchParams;
  const source = params.get("source") === "people" ? "people" : "review";
  if (source === "people") await requirePermission("USERS_MANAGE", "ROLES_MANAGE");
  else await requireUser();
  if (!photosConfigured()) return new Response("Photos are not configured", { status: 404 });

  const { employeeId } = await ctx.params;
  const key = await peoplePhotoKey(employeeId, source);
  if (!key) return new Response("No photo", { status: 404 });

  const size = params.get("size") === "full" ? "full" : "thumb";
  const photo = await fetchPeoplePhoto(key, size);
  if (!photo) return new Response("No photo", { status: 404 });

  return new Response(photo.body, {
    headers: {
      "Content-Type": photo.type,
      // The URL carries the storage key (?v=), so it can be cached hard: a new upload gets a new URL.
      "Cache-Control": params.get("v") === key ? "private, max-age=604800, immutable" : "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
