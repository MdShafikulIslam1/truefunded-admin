/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginValidationSchema,
  resetPasswordSchema,
  signValidationSchema,
  withdrawSchema,
} from "@/validation";
import { z } from "zod";
import { TUser } from "./Tuser";
export type IMeta = {
  page: number;
  limit: number;
  total: number;
};

export type ISuccessResponse = {
  data: any;
  meta?: IMeta;
};
export type IGenericErrorMessages = {
  path: string | number;
  message: string;
};

export type IGenericErrorResponse = {
  statusCode: number;
  message: string;
  errorMessages: IGenericErrorMessages[];
};

export type TWithdrawField = z.infer<typeof withdrawSchema>;
export type TSignupField = z.infer<typeof signValidationSchema>;
export type TLoginFields = z.infer<typeof loginValidationSchema>;
export type TChangePasswordFields = z.infer<typeof changePasswordSchema>;
export type TForgotPasswordFields = z.infer<typeof forgotPasswordSchema>;
export type TResetPasswordFields = z.infer<typeof resetPasswordSchema>;

export type TFund = {
  label: string;
  value: number;
  price: number;
};

export type TTableRow = {
  label: string;
  sell_1: string;
  sell_2?: string;
  sell_3?: string;
};

export type TChallenge = {
  id: number;
  name: string;
  founds: TFund[];
  table: {
    column_count: number;
    head: string[];
    rows: TTableRow[];
  };
};

export type TEvaluationType =
  | "evaluation_1"
  | "evaluation_2"
  | "instantFunding";
export type TPlatform = "c_trader" | "meta_trader_4" | "meta_trader_5";

export type TCertificate = {
  id: string;
  topic:
    | "phase_1"
    | "phase_2"
    | "funded"
    | "payout"
    | "overall_payout"
    | "max_allocation";
  amount?: number;
  userId: string;
  user: TUser;
};
