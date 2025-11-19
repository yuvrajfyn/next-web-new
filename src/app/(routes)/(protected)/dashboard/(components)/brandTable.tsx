"use client";
import { ApiConstants } from "@/services/apiConstants";
import { HttpMethodApi, makeRequest } from "@/services/apiInstance";
import { BusinessItem, CompaniesModel } from "@/services/models";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const BrandTable = () => {
  const t = useTranslations();
  const [tableData, setTableData] = useState<BusinessItem[]>([]);
  useEffect(() => {
    CompaniesApi.mutate({
      Usage: "2",
      IncludeInactive: true,
      SortColumn: "businessname",
      PageNumber: 1,
      PageSize: 5,
    });
  }, []);

  const CompaniesApi = useMutation({
    mutationFn: (sendData: Record<string, any>) => {
      return makeRequest<CompaniesModel>({
        endpoint: ApiConstants.Companies,
        method: HttpMethodApi.Get,
        data: sendData.payload,
      });
    },
    onMutate(variables) {},
    onSettled(data, error, variables, context) {},
    onSuccess(data, variables, context) {
      if (data.data?.list) {
        setTableData(data.data?.list);
      }
    },
    onError(error, variables, context) {},
  });
  return (
    <>
      <Table aria-label="Example static collection table">
        <TableHeader>
          <TableColumn>Business Name</TableColumn>
          <TableColumn>Landing Page</TableColumn>
          <TableColumn>Launch Page</TableColumn>
          <TableColumn>On Boarding Status</TableColumn>
        </TableHeader>
        <TableBody>
          {tableData.length > 0 ? (
            tableData.map((item, index) => (
              <TableRow key={item.id ?? index}>
                <TableCell>{item.businessName}</TableCell>
                <TableCell>{item.landingPage}</TableCell>
                <TableCell>{item.launchPage}</TableCell>
                <TableCell>
                  {item.isonboardingcomplete ? "Yes" : "No"}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4}>{t("DataNotAvailable")}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
};

export default BrandTable;
