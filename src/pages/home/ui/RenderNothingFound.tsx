import { CircleIcon } from "../../../shared/icons/CircleIcon";
import { Button } from "../../../shared/ui/Button";
import { NothingFound } from "../../../shared/ui/NothingFound";
import styles from "./RenderNothingFound.module.scss";

type RenderNothingFoundProps = {
  errorStatus: number;
  search: string;
};

export function RenderNothingFound({
  errorStatus,
  search,
}: RenderNothingFoundProps) {
  if (errorStatus >= 500)
    return (
      <NothingFound
        icon={<CircleIcon size={96} border={1} color="var(--color-coral)" />}
        heading={"Не удалось загрузить персонажей"}
        description={"Проверь подключение к интернету и попробуй ещё раз."}
        actionSlot={
          <Button
            onClick={() => location.reload()}
            className={styles.errorButton}
          >
            Повторить
          </Button>
        }
      />
    );
  if (errorStatus === 404)
    return (
      <NothingFound
        icon={<CircleIcon size={96} border={1} color="var(--color-fog)" />}
        heading={"Никого не нашли"}
        description={`По запросу «${search}» персонажей нет. Проверь написание или очисти поиск.`}
      />
    );
  return null;
}
