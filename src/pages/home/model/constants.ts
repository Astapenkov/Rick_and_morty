import { AlienIcon } from "../../../shared/icons/AlienIcon";
import { HumanIcon } from "../../../shared/icons/HumanIcon";
import { RobotIcon } from "../../../shared/icons/RobotIcon";
import { UnknownIcon } from "../../../shared/icons/UnknownIcon";

export const SPECIES_ICON_MAP = Object.freeze({
  Human: HumanIcon,
  Alien: AlienIcon,
  Robot: RobotIcon,
  unknown: UnknownIcon,
} as const);
