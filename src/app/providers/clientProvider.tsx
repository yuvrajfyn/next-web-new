"use client";
import { TenantInfoType } from "@/services/types";
import { HeroUIProvider } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import * as React from "react";
import AuthProvider from "./authProvider";

export type ClientProviderProps = {
  children: React.ReactNode;
  authInfo: TenantInfoType;
};

const ClientProvider = ({ children, authInfo }: ClientProviderProps) => {
  const [queryClient] = React.useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider authInfo={authInfo}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
        >
          <HeroUIProvider className="bg-background">{children}</HeroUIProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default ClientProvider;
