import { CookiesType, TenantColorsType } from "@/services/types";
import { OneColors, ThreeColors, TwoColors } from "@/tenants";
import { colorManipulation } from "@/utils/themeUtils/colorManipulation";
import { fetchTenantColorsFromApi } from "@/utils/themeUtils/fetchTenantColor";
import { cookies } from "next/headers";

export const tenants: Record<string, TenantColorsType> = {
  one: OneColors,
  two: TwoColors,
  three: ThreeColors,
};

export const getTenantStyle = async () => {
  const store = await cookies();
  const tenantSub = store.get(CookiesType.tenant)?.value || "one";

  const tenantApiResponse = await fetchTenantColorsFromApi(tenantSub);
  // const tenant = tenants[tenantSub];

  if (tenantApiResponse.success && tenantApiResponse.data) {
    const tenant = tenantApiResponse.data;

    return {
      ...tenant,
      color: tenant.isColor ? colorManipulation(tenant.color) : "",
    };
  } else {
    return {
      isColor: false,
      color: "",
      tenantInfo: { isData: false },
    };
  }
};
