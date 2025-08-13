import { Position } from "./position";
import { Notice } from "./notice";
import { Language } from "./language";
import { AccountStatus } from "./account-status";
import { Wallet } from "./wallet";

export class Agree {
  id?: string;
  updated ?: number;
  ag_latitude?: number;
  ag_longitude?: number;
  activity?: string;
  locationImage?: string;
  phoneNumber?: string;
  cache?:number;
}
