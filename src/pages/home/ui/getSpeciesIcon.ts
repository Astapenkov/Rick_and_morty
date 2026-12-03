import { SPECIES_ICON_MAP } from "../model/constants";
import { UnknownIcon } from "../../../shared/icons/UnknownIcon";

export function getSpeciesIcon(species: string) {
  if (species in SPECIES_ICON_MAP) {
    return SPECIES_ICON_MAP[species as keyof typeof SPECIES_ICON_MAP];
  }
  return UnknownIcon;
}
