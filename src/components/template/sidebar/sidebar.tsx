"use client";
import { CustomImage } from "@/components/custom";
import { useWindowWidth } from "@/hooks";
import { Images } from "@/public";
import { ProtectedRoutes } from "@/services/types/navigation/protectedRoutes";
import { useSidebarStore } from "@/store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
import { LuDot } from "react-icons/lu";
import { MdOutlineSpaceDashboard } from "react-icons/md";
import NavItem from "./navItem";

const navList = [
  {
    label: "Dahboard",
    icon: <MdOutlineSpaceDashboard size={24} className="p-0.5" />,
    href: ProtectedRoutes.dashboard,
  },
  {
    label: "Home",
    icon: <FiHome size={24} className="p-0.5" />,
    href: undefined,
    subItem: [
      {
        label: "feed",
        icon: <LuDot size={24} className="p-0.5" />,
        href: ProtectedRoutes.feed,
      },
      {
        label: "Chat",
        icon: <LuDot size={24} className="p-0.5" />,
        href: ProtectedRoutes.chat,
      },
    ],
  },

  {
    label: "Setting",
    icon: <IoSettingsOutline size={24} className="p-0.5" />,
    href: ProtectedRoutes.settings,
  },
];

type SidebarProps = {
  onClose?: () => void;
  fromLayout?: boolean;
};

const Sidebar = ({ onClose, fromLayout }: SidebarProps) => {
  const { isMobile } = useWindowWidth();
  const pathname = usePathname();
  const sidebarState = useSidebarStore((state) => state.sidebarState);
  const isSidebarOpen = isMobile ? true : sidebarState;

  if (isMobile && fromLayout) return;

  return (
    <aside
      className={`${fromLayout ? " max-lg:hidden" : "max-lg:flex"} ${
        isSidebarOpen ? "w-full lg:w-64 " : "w-full lg:w-20"
      } flex flex-col items-center px-4 h-full bg-surface lg:shadow-sm z-30 duration-250`}
    >
      <Link
        href={ProtectedRoutes.dashboard}
        className={`flex items-center justify-start w-full ${
          isSidebarOpen ? "px-3" : "px-1"
        } h-16 overflow-hidden`}
      >
        <CustomImage
          src={isSidebarOpen ? Images.appBanner : Images.appIcon}
          width={isSidebarOpen ? 150 : 40}
          height={30}
          alt={"app banner"}
          className={isSidebarOpen ? "min-w-36" : ""}
        />
      </Link>

      <nav className="flex flex-col items-start w-full">
        {navList.map((item, index) => (
          <NavItem
            key={index}
            item={item}
            pathname={pathname}
            isSidebarOpen={isSidebarOpen}
            onClose={onClose}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
