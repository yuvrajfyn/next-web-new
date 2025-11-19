import { LoginButton, Text } from "@/components/common";
import { TextVariant } from "@/components/common/text/text";
import { Screen } from "@/components/template";

const Error = () => {
  return (
    <Screen
      className=" flex flex-col gap-4 items-center justify-center"
      containerStyle=" h-full w-full"
    >
      <Text variant={TextVariant.bodyLg}>
        {"unable to authorize please try. agin"}
      </Text>
      <LoginButton />
    </Screen>
  );
};

export default Error;
