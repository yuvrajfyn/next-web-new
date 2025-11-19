import { Text } from "@/components/common";
import { TextVariant } from "@/components/common/text/text";
import Link from "next/link";
import Year from "./year";

const footer = () => {
  return (
    <footer className=" flex items-center py-2 md:py-4 px-4 sm:px-6 md:px-8">
      <div className="container mx-auto flex items-center justify-between flex-auto">
        <Text variant={TextVariant.bodySm} className="text-outline">
          {`Copyright © ${(<Year />)} `}
          <Text className="font-bold">{` Fynancial `}</Text>
          {`All rights reserved.`}
        </Text>
        <div className="text-outline font-medium">
          <Link className="" href="/#">
            Term &amp; Conditions
          </Link>
          <span className="mx-2 "> | </span>
          <Link className="" href="/#">
            Privacy &amp; Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default footer;
