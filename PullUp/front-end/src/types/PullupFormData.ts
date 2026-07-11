import type { PullupLocation } from '../lib/locationTypes'

export interface PullupFormData {
  title: string;
  description: string;
  location: PullupLocation | null;
  date: string;
  time: string;
  inviteeIds: string[];
  plusOneAllowed: boolean;
}