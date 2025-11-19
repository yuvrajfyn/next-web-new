"use client";

import { CustomSize } from "@/services/types";
import { Autocomplete, AutocompleteItem } from "@heroui/react";

export type AutoItem = {
  key: string | number;
  label: string;
};

type CustomAutoCompleteProps<T extends AutoItem> = {
  items: T[];
  label?: string;
  placeholder?: string;
  size?: CustomSize;
  className?: string;
  defaultSelectedItem?: string | number;
  onSelection?: (value: string | number) => void;
  isRequired?: boolean;
  clearIcon?: boolean;
};

const CustomAutoComplete = <T extends AutoItem>({
  items,
  defaultSelectedItem,
  label = "Select",
  placeholder = "Search…",
  size = CustomSize.sm,
  className = "max-w-xs",
  isRequired = false,
  clearIcon = true,
  ...props
}: CustomAutoCompleteProps<T>) => {
  //   const [value, setValue] = useState("");

  const onSelectionChange = (id: any) => {
    if (props.onSelection) {
      props.onSelection(id);
    }
  };

  //   const onInputChange = (value: string) => {
  //     setValue(value);
  //   };

  return (
    <Autocomplete
      className={className}
      defaultItems={items}
      label={label}
      placeholder={placeholder}
      size={size}
      isRequired={isRequired}
      //   onInputChange={onInputChange}
      onSelectionChange={onSelectionChange}
      defaultSelectedKey={defaultSelectedItem ? defaultSelectedItem : undefined}
      classNames={{
        clearButton: `${clearIcon ? "block" : "hidden"}`,
      }}
    >
      {(item) => (
        <AutocompleteItem key={item.key}>{item.label}</AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default CustomAutoComplete;
