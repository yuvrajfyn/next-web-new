"use server";

import { CookiesType } from "@/services/types";
import { cookies } from "next/headers";

export async function setTenantInfoCookie(data: any) {
  const cookieStore = await cookies();
  cookieStore.set(CookiesType.tenantInfo, JSON.stringify(data), {
    path: "/",
  });
}
