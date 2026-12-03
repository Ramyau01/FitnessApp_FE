import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { trainerAPI } from "@/lib/api/trainers";
const isProtectedRoute = createRouteMatcher([
  "/signup-complete",
  "/dashboard(.*)",
]);
//trainer route matcher
const isTrainerSignupRoute = createRouteMatcher(["/sign-up"]);

//client route matcher
const isTrainerSlugRoute = createRouteMatcher([
  "/trainer/:slug((?!sign-up|login|dashboard)[^/]+)(.*)",
]);
const reserved = new Set(["dashboard", "sign-up", "client", "trainer"]);

export default clerkMiddleware(async (auth, req: NextRequest) => {
  //protected route
  //// handles redirect to sign-in automatically
  // if (isProtectedRoute(req)) await auth.protect();
  if (isProtectedRoute(req)) {
    const { userId } = await auth();
    console.log("[middleware] protected route hit", {
      path: req.nextUrl.pathname,
      userId,
    });
    await auth.protect();
  }

  //trainer route
  if (isTrainerSignupRoute(req)) {
    console.log("[middleware] Trainer Signup ");
    const response = NextResponse.next();
    // If there's a trainer_id cookie but this is a direct /sign-up
    // it means a trainer is signing up, not a client
    const hasTrainerIdCookie = req.cookies.get("trainer_id");
    if (hasTrainerIdCookie) {
      response.cookies.delete("trainer_id");
      response.cookies.delete("slug");
      response.cookies.delete("signup_role");
      console.log(
        "[middleware] Cleared stale trainer cookies on trainer signup path"
      );
      response.cookies.set("signup_role", "trainer", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        path: "/",
        maxAge: 60 * 60,
      });
    }
  }
  //client route
  if (isTrainerSlugRoute(req)) {
    //fetch slug from URL
    const pathname = req.nextUrl.pathname;
    const slug = pathname.split("/")[2];

    console.log("[middleware]", req.nextUrl.pathname, {
      matched: isTrainerSlugRoute(req),
      slug: slug,
      cookie: req.cookies.get("trainer_id"),
    });
    ///trainer/[slug]/sign-up - slug should not be any other path like dashboard
    if (!slug || reserved.has(slug)) return NextResponse.next();

    // Check both cookies together — if either is missing, re-validate
    const cachedSlug = req.cookies.get("slug")?.value;
    const cachedTrainerId = req.cookies.get("trainer_id")?.value;
    const cachedRole = req.cookies.get("signup_role")?.value;
    const cacheIsValid =
      slug === cachedSlug && !!cachedTrainerId && cachedRole === "client";
    if (cacheIsValid) return NextResponse.next();

    try {
      const res = await trainerAPI.getTrainerBySlug(slug);
      if (!res?.trainer_id) {
        console.log(
          "[middleware]",
          `Fail: Trainer with slug ${slug} not found`,
          res
        );
        return NextResponse.redirect(new URL("/not-found", req.url));
      }

      const response = NextResponse.next();
      console.log("[middleware]", `Success: Trainer with ${slug} found`, res);
      const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax" as const,
        path: "/",
        maxAge: 60 * 60,
      };
      response.cookies.set("trainer_id", res.trainer_id, cookieOptions);
      response.cookies.set("slug", res.slug ?? "", cookieOptions);
      response.cookies.set("signup_role", "client", cookieOptions);

      console.log(`[middleware] Trainer found for slug: ${slug}`);
      return response;
    } catch (err) {
      console.error("[middleware] Failed to fetch trainer:", err);
      return NextResponse.redirect(new URL("/error", req.url));
    }
  }
  // Default: continue normally
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
