import { Switch } from "@heroui/react";

type CustomSwitchProps = {
  content?: string;
  isSelected?: boolean;
  setIsSelected?: (value: boolean) => void;
};

const CustomSwitch = ({
  content,
  isSelected,
  setIsSelected,
}: CustomSwitchProps) => {
  return (
    <Switch isSelected={isSelected} onValueChange={setIsSelected}>
      {content}
    </Switch>
  );
};

export default CustomSwitch;
