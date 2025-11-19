import { LayoutTypes } from "@/services/types";

const layout = ({ children }: LayoutTypes) => {
  return <div className="flex h-lvh">{children}</div>;
};

export default layout;
