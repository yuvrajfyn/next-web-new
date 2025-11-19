import { Screen } from "@/components/template";
import { Suspense } from "react";
import Chat from "./(components)/chat";

export default function ChatWrapper() {
  return (
    <Suspense fallback={<div>Loading chat...</div>}>
      <AsyncChat />
    </Suspense>
  );
}

async function AsyncChat() {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve("intentional Delay");
    }, 5000);
  });

  return (
    <Screen>
      <Chat />
    </Screen>
  );
}
