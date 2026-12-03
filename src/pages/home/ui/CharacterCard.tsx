import type { Character } from "../../../shared/api/characters/characters.type";
import { EarthIcon } from "../../../shared/icons/EarthIcon";
import styles from "./Character.module.scss";
import { getSpeciesIcon } from "./getSpeciesIcon";
import { Link } from "react-router-dom";
import { ROUTES } from "../../../shared/router/routes";
import { type ReactNode } from "react";
import clsx from "clsx";

type CharacterCardProps = {
  character?: Character;
  afterSlot?: ReactNode;
  isLoading?: boolean;
};

export function CharacterCard({
  character,
  afterSlot,
  isLoading,
}: CharacterCardProps) {
  const SpeciesIcon = character ? getSpeciesIcon(character.species) : null;

  return (
    <Link
      className={styles.cardLink}
      to={character ? ROUTES.character(character.id) : "#"}
    >
      <li className={clsx(styles.cardCharacter, isLoading && styles.skeleton)}>
        <div
          className={
            isLoading
              ? clsx(styles.cardMedia, styles.skeleton_img)
              : styles.cardMedia
          }
        >
          {afterSlot}
          {!isLoading ? (
            <img src={character ? character.image : undefined} />
          ) : (
            <div />
          )}
        </div>
        <div
          className={clsx(styles.cardBody, isLoading && styles.skeleton_body)}
        >
          <h2
            className={clsx(
              styles.cardName,
              isLoading && styles.skeleton_line,
              isLoading && styles.skeleton_line_title,
            )}
          >
            {character?.name}
          </h2>
          <p
            className={clsx(styles.cardInfo, isLoading && styles.skeleton_line)}
          >
            {/* eslint-disable-next-line react-hooks/static-components */}
            {SpeciesIcon && <SpeciesIcon />}
            {character?.species}
          </p>
          <p
            className={clsx(
              styles.cardInfo,
              isLoading && styles.skeleton_line,
              isLoading && styles.skeleton_line_last,
            )}
          >
            {character && <EarthIcon />}
            {character?.origin.name}
          </p>
        </div>
      </li>
    </Link>
  );
}
