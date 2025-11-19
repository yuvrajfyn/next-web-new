import { NEXT_PUBLIC_API_BASE_URL } from "@/config/environment";
import { TenantResponse } from "@/services/types";

export const fetchTenantColorsFromApi = async (
  tenantSub: string
): Promise<TenantResponse> => {
  //   const token = cookies().get("accessTokenFyn")?.value;

  const res = await fetch(
    `${NEXT_PUBLIC_API_BASE_URL}/api/tenants/color/${tenantSub}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        //   ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: 3600 }, // cache for 1 hour
    }
  );

  if (!res.ok)
    return { success: false, message: "Failed to fetch tenant details" };

  const json = await res.json();

  return { success: true, data: json.data }; // Expect your API to return{color: tenantColorType, tenantInfo:TenantType}
};
