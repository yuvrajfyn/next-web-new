"use client";
import { ApiConstants } from "@/services/apiConstants";
import { HttpMethodApi, makeRequest } from "@/services/apiInstance";
import { HelloModel } from "@/services/models";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const FeedPage = () => {
  const [message, setMessage] = useState("static");

  useEffect(() => {
    HelloApi.mutate({});
  }, []);

  const HelloApi = useMutation({
    mutationFn: (sendData: Record<string, any>) => {
      return makeRequest<HelloModel>({
        endpoint: ApiConstants.Hello,
        method: HttpMethodApi.Get,
        data: sendData.payload,
        withoutBaseModel: true,
      });
    },
    onMutate(variables) {},
    onSettled(data, error, variables, context) {},
    onSuccess(data, variables, context) {
      setMessage(data.message);
    },
    onError(error, variables, context) {},
  });
  return <>{message}</>;
};

export default FeedPage;
