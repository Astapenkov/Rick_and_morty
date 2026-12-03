import { NavLink, useParams } from "react-router-dom";
import { BackIcon } from "../../../shared/icons/BackIcon";
import styles from "./Character.module.scss";
import { ROUTES } from "../../../shared/router/routes";
import type { Character } from "../../../shared/api/characters/characters.type";
import { useEffect, useState } from "react";
import { getSingleCharacter } from "../../../shared/api/characters/characters";
import { StatusIcon } from "../../../shared/icons/StatusIcon";
import { getStatusCharacter } from "./getStatusCharacter";
import { FavoriteButton } from "../../../features/favorite/ui/FavoriteButton";

export function Character() {
  const { id } = useParams();
  const [character, setCharacter] = useState<Character | undefined>(undefined);

  useEffect(() => {
    const query = async () => {
      const data = await getSingleCharacter(id!);
      setCharacter(data);
    };
    query();
  }, [id]);

  return (
    <div className="container">
      <NavLink className={styles.back} to={ROUTES.home}>
        <BackIcon />
        Назад к списку
      </NavLink>
      <article className={styles.character}>
        <div className={styles.character_img}>
          <img className={styles.img} src={character?.image} />
        </div>
        <div>
          <h1>{character?.name}</h1>
          <p className={styles.statusCharacter}>
            <span className={styles[getStatusCharacter(character?.status)]}>
              {<StatusIcon />}
            </span>
            {character?.status}
          </p>
          <dl className={styles.facts}>
            <div className={styles.facts_row}>
              <dt>Вид</dt>
              <dd>{character?.species}</dd>
            </div>
            <div className={styles.facts_row}>
              <dt>Пол</dt>
              <dd>{character?.gender}</dd>
            </div>
            <div className={styles.facts_row}>
              <dt>Происхождение</dt>
              <dd>{character?.origin.name}</dd>
            </div>
            <div className={styles.facts_row}>
              <dt>Последняя локация</dt>
              <dd>{character?.location.name}</dd>
            </div>
            <div className={styles.facts_row}>
              <dt>Эпизодов</dt>
              <dd>{character?.episode.length}</dd>
            </div>
          </dl>
          <FavoriteButton
            characterId={Number(id!)}
            variant={"default"}
            className={styles.btnFavorite}
          />
        </div>
      </article>
    </div>
  );
}
