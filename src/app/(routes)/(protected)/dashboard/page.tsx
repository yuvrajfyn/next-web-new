import { Text } from "@/components/common";
import { Screen } from "@/components/template";
import BrandTable from "./(components)/brandTable";

const Dashboard = () => {
  return (
    <Screen className="bg-surface flex flex-col gap-2 lg:gap-4">
      <Text as="p" className="">
        {"Dashboard"}
      </Text>
      {/* <TestError /> */}
      <BrandTable />
    </Screen>
  );
};

export default Dashboard;
