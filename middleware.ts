import { NextRequest, NextResponse } from "next/server";

// Links copied from view-source contain "&amp;" instead of "&", so the image
// optimizer receives "amp;w" / "amp;q" and rejects the request. Redirect such
// URLs to the correctly formed one.
export function middleware(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const hasEscaped = Array.from(searchParams.keys()).some((k) =>
    k.startsWith("amp;")
  );
  if (!hasEscaped) return NextResponse.next();

  const fixed = request.nextUrl.clone();
  fixed.search = "";
  searchParams.forEach((value, key) => {
    fixed.searchParams.set(key.replace(/^amp;/, ""), value);
  });
  return NextResponse.redirect(fixed, 308);
}

export const config = {
  matcher: ["/_next/image"],
};
