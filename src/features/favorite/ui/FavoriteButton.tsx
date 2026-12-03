import { HeartIcon } from "../../../shared/icons/HeartIcon";
import { Button } from "../../../shared/ui/Button";
import { useFavoriteContext } from "../model/context/FavoriteContext";

type FavoriteButtonProps = {
  characterId: number;
  variant: "icon" | "default";
  className?: string;
};

export function FavoriteButton({
  characterId,
  variant,
  className,
}: FavoriteButtonProps) {
  const { favorite, handleAdd, handleRemove } = useFavoriteContext();
  const isFavorite = favorite.has(characterId!);
  return (
    <Button
      className={className}
      variant={variant}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        return isFavorite
          ? handleRemove(characterId!)
          : handleAdd(characterId!);
      }}
    >
      <>
        {<HeartIcon filled={isFavorite} />}
        {variant === "default" &&
          (isFavorite ? "В избранном" : "Добавить в избранное")}
      </>
    </Button>
  );
}
