"use client";
import { Spinner } from "@heroui/react";

export enum SpinnerVarient {
  default = "default",
  simple = "simple",
  gradient = "gradient",
  spinner = "spinner",
  wave = "wave",
  dots = "dots",
}

type CustomSpinnerProps = {
  variant?: SpinnerVarient;
};

const CustomSpinner = ({
  variant = SpinnerVarient.default,
  ...props
}: CustomSpinnerProps) => {
  return <Spinner variant={variant} />;
};

export default CustomSpinner;
