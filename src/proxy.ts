
import { NextResponse } from "next/server"; import type { NextRequest } from "next/server";
export function proxy(req:NextRequest){ if(req.nextUrl.pathname==="/"){ const u=req.nextUrl.clone(); u.pathname="/ja"; return NextResponse.redirect(u); } }
export const config={matcher:["/"]};
