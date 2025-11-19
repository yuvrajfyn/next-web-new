"use client";
import { CustomDrawer } from "@/components/custom";
import { DrawerPlacement } from "@/components/custom/customDrawer/customDrawer";
import { useWindowWidth } from "@/hooks";
import { useSidebarStore } from "@/store";
import { useState } from "react";
import { AiTwotoneBell } from "react-icons/ai";
import { HiMenuAlt2, HiOutlineSearch } from "react-icons/hi";
import Sidebar from "../sidebar/sidebar";
import Setting from "./setting";

const header = () => {
  const { isMobile } = useWindowWidth(); //get the width
  const setSidebarState = useSidebarStore((state) => state.setSidebarSate); // state for toggling sidebar
  const [mouted, setMouted] = useState(false);

  //trigger for collapsable sidebar desktop
  const Trigger = () => {
    return (
      <span
        onClick={isMobile ? undefined : setSidebarState}
        className="hover:bg-background p-2 rounded-full duration-250 "
      >
        <HiMenuAlt2 size={24} className="text-outline cursor-pointer" />
      </span>
    );
  };

  //trigger for drawer for mobile
  const DrawerTrigger = () => {
    return (
      <CustomDrawer
        className="w-64 p-0"
        headerStyle="py-2 px-0"
        bodyStyle="p-0"
        placement={DrawerPlacement.left}
        renderContent={(onClose) => (
          <>
            <Sidebar onClose={onClose} />
          </>
        )}
        trigger={Trigger()}
      />
    );
  };

  return (
    <header className="flex items-center justify-between h-16 p-4 bg-surface shadow-sm sticky top-0 z-20">
      <div className="flex gap-2.5">
        {isMobile ? <DrawerTrigger /> : <Trigger />}

        <span className="hover:bg-background p-2 rounded-full duration-250 ">
          <HiOutlineSearch size={24} className="text-outline cursor-pointer" />
        </span>
      </div>

      <div className="flex gap-2.5">
        <span className="hover:bg-background p-2 rounded-full duration-250 ">
          <AiTwotoneBell size={24} className="text-outline cursor-pointer" />
        </span>

        <Setting />
      </div>
    </header>
  );
};

export default header;
