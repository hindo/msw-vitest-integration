import { useEffect, useLayoutEffect, useRef, type FC } from "react";
import type { Item } from "../models/Item";

type DialoPropType = {
  open: boolean;
  onClose: () => void;
  item?: Item;
};

export const Dialog: FC<DialoPropType> = ({ item, open, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const handleDialogClose = () => {
      onClose();
    };

    dialogRef.current?.addEventListener("close", handleDialogClose);
  }, []);

  useEffect(() => {
    if (dialogRef.current && open) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [open]);

  return (
    <dialog data-testid="dialog" ref={dialogRef}>
      <div>{item?.name}</div>
    </dialog>
  );
};
