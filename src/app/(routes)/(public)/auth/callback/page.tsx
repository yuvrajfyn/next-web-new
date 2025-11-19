import { Screen } from "@/components/template";
import CallBack from "./(components)/callBack";

const Callback = () => {
  return (
    <Screen
      className=" flex flex-col gap-4 items-center justify-center"
      containerStyle=" h-full w-full"
    >
      <CallBack />
    </Screen>
  );
};

export default Callback;
