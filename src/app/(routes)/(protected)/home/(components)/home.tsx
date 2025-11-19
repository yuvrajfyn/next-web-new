"use client";
import { Text } from "@/components/common";
import { useTranslations } from "next-intl";

const Home = () => {
  const t = useTranslations(); // use for translation

  return (
    <>
      <Text>
        {`Home this is our`}
        <Text className="text-primary">{` ${t("beautiful")} `}</Text>
        {`home`}
      </Text>
      <p>{t("second")}</p>
    </>
  );
};

export default Home;
