"use client";

import { Text } from "@/components/common";
import { TextVariant } from "@/components/common/text/text";
import { CustomSpinner } from "@/components/custom";
import { SpinnerVarient } from "@/components/custom/customSpinner/customSpinner";
import { useAuth0 } from "@auth0/auth0-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const CallBack = () => {
  const { isAuthenticated, error, isLoading, loginWithRedirect } = useAuth0();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        router.replace("/dashboard");
      } else if (error) {
        router.replace("/auth/error");
      } else {
        loginWithRedirect();
      }
    }
  }, [isLoading, isAuthenticated, error]);

  return (
    <>
      <Text variant={TextVariant.bodyLg}>
        {error ? "proceeding" : "Autherizing you"}
      </Text>
      <CustomSpinner variant={SpinnerVarient.gradient} />
    </>
  );
};

export default CallBack;
