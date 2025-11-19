import { CookiesType, LocaleEnum } from "@/services/types";
import { NextIntlClientProvider } from "next-intl";
import { cookies } from "next/headers";
import * as React from "react";

const ServerProvider = async ({ children }: { children: React.ReactNode }) => {
  const store = await cookies();
  const locale = store.get(CookiesType.locale)?.value || LocaleEnum.en; // for getting the language

  const messages = (await import(`@/translations/${locale}.json`)).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
};

export default ServerProvider;
