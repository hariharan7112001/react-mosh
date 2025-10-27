interface buttonProps {
  Children: string;
  onClick: () => void;
  color?: "primary" | "secondary" | "danger";
}

export const ButtonComponent = ({
  Children,
  onClick,
  color = "danger",
}: buttonProps) => {
  return (
    <>
      <button className={"btn btn-" + color} onClick={onClick}>
        {Children}
      </button>
    </>
  );
};
