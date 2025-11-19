import { Text } from "@/components/common";
import { TextVariant } from "@/components/common/text/text";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <Text variant={TextVariant.bodyLg} className="text-primary font-semibold">
        Page Not Found root
      </Text>
      <Text
        variant={TextVariant.bodySm}
        className="text-on-surface-variant mt-2"
      >
        The page you’re looking for doesn’t exist or has been moved.
      </Text>
    </div>
  );
}
