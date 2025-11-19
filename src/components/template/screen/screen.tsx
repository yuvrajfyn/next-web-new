import { LayoutTypes } from "@/services/types";

const Screen = ({ children, className, containerStyle }: LayoutTypes) => {
  return (
    <section
      className={`flex h-full px-4 sm:px-6 pt-4 sm:pt-6 md:px-8 overflow-hidden ${containerStyle}`}
    >
      <div
        className={`container mx-auto ${className} text-primary-text font-medium rounded-lg px-4 sm:px-6 py-4 sm:py-6 md:px-8`}
      >
        {children}
      </div>
    </section>
  );
};

export default Screen;
