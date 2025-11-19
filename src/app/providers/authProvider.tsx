"use client";

import { CookiesType } from "@/services/types";
import { Auth0Provider } from "@auth0/auth0-react";
import Cookies from "js-cookie";
import { ClientProviderProps } from "./clientProvider";

const AuthProvider = ({ children, authInfo }: ClientProviderProps) => {
  if (authInfo.isData == false) {
    Cookies.set(CookiesType.isAuthEnable, "false");
    const isAuthenticated = Cookies.get(CookiesType.isAuthenticated);

    if (!isAuthenticated) {
      Cookies.set(CookiesType.isAuthenticated, "false");
    }
    return <>{children}</>;
  }
  Cookies.set(CookiesType.isAuthEnable, "true");
  return (
    <Auth0Provider
      domain={authInfo.domain!}
      clientId={authInfo.clientId!}
      authorizationParams={{
        redirect_uri: authInfo.redirect_uri,
      }}
    >
      {children}
    </Auth0Provider>
  );
};

export default AuthProvider;
