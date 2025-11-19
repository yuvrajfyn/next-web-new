export type TenantColorSet = {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
};

export type TenantColorsType = {
  light: TenantColorSet;
  dark: TenantColorSet;
};

export type TenantInfoType = {
  domain?: string;
  clientId?: string;
  redirect_uri?: string;
  isData?: boolean;
};

export type TenantResponse =
  | {
      success: true;
      data: {
        tenantInfo: TenantInfoType;
        isTenantInfo: boolean;
        color: TenantColorsType;
        isColor: boolean;
      };
    }
  | {
      success: false;
      message: string;
    };
