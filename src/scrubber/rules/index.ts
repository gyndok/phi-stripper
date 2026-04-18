import { Category } from "../types";
import { ssnRule } from "./ssn";
import { mrnRule } from "./mrn";
import { accountRule } from "./account";
import { faxRule } from "./fax";
import { phoneRule } from "./phone";
import { emailRule } from "./email";
import { urlRule } from "./url";
import { ipRule } from "./ip";
import { zipRule } from "./zip";
import { dateRule } from "./date";
import { addressRule } from "./address";

export interface Rule {
  name: string;
  category: Category;
  regex: () => RegExp;
  accept?: (match: RegExpExecArray, fullText: string) => boolean;
}

export const RULE_ORDER: Category[] = [
  "SSN",
  "MRN",
  "ACCOUNT",
  "FAX",
  "PHONE",
  "EMAIL",
  "URL",
  "IP",
  "ZIP",
  "DATE",
  "ADDRESS",
];

export const RULES: Rule[] = [
  ssnRule,
  mrnRule,
  accountRule,
  faxRule,
  phoneRule,
  emailRule,
  urlRule,
  ipRule,
  zipRule,
  dateRule,
  addressRule,
];
