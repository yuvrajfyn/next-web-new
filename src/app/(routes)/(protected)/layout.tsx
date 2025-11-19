import { Footer, Header, Sidebar } from "@/components/template";
import { LayoutTypes } from "@/services/types";

const layout = ({ children }: LayoutTypes) => {
  return (
    <div className="flex h-lvh overflow-hidden">
      <Sidebar fromLayout={true} />
      <div className="grow flex flex-col overflow-scroll h-lvh">
        <Header />
        <main className="grow">{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default layout;
