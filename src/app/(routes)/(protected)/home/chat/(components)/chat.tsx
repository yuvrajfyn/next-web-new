"use client";
import { CustomButton, CustomDrawer } from "@/components/custom";
import { DrawerPlacement } from "@/components/custom/customDrawer/customDrawer";
import { CustomColor } from "@/services/types";

const Chat = () => {
  return (
    <>
      <CustomDrawer
        title="User Settings"
        content={<p>Drawer body content goes here.</p>}
        placement={DrawerPlacement.right}
        renderContent={(onClose) => (
          <>
            <CustomButton onClick={onClose} color={CustomColor.primary}>
              Open Drawer
            </CustomButton>
          </>
        )}
        trigger={<span>chat open</span>}
      />
    </>
  );
};

export default Chat;
