import { useEffect, useState, type FC } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/store";
import { fetchList, selectList } from "../../store/ItemReducer";
import { Dialog } from "../../components/Dialog";
import type { Item } from "../../models/Item";

export const Home: FC = () => {
  const dispatch = useAppDispatch();

  const [item, setItem] = useState<Item>();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const list = useAppSelector(selectList);

  useEffect(() => {
    dispatch(fetchList());
  }, [dispatch]);

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "start" }}
    >
      <h2 data-testid="page-header">Home</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {list.map((item) => (
          <div
            data-testid={`item-${item.id}-container`}
            onClick={() => {
              setItem(item);
              setIsOpen(true);
            }}
            key={item.id}
            id={item.id.toString()}
            style={{
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
            }}
          >
            <img
              style={{ borderRadius: "15px", overflow: "hidden" }}
              src={item.image}
              alt={item.name}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <span
                data-testid={`name-${item.id}`}
                style={{ fontSize: "20px" }}
              >
                {item.name}
              </span>
              <span style={{ fontSize: "10px" }}>{item.gender}</span>
            </div>
            <span style={{ fontSize: "14px" }}>{item.location.name}</span>
          </div>
        ))}
      </div>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} item={item} />
    </div>
  );
};
