import { STATUS_CHARACTER_MAP } from "../model/constants";

export function getStatusCharacter(status = "") {
  if (status in STATUS_CHARACTER_MAP) {
    return STATUS_CHARACTER_MAP[status as keyof typeof STATUS_CHARACTER_MAP];
  }
  return status;
}
