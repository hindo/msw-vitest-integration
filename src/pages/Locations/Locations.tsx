import { useEffect } from "react";
import { fetchLocations, selectLocations } from "../../store/LocationReducer";
import { useAppDispatch, useAppSelector } from "../../hooks/store";

import type { Location } from "../../models/Location";

export const Locations = () => {
  const dispatch = useAppDispatch();

  const locations = useAppSelector(selectLocations);

  useEffect(() => {
    dispatch(fetchLocations());
  }, [dispatch]);

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "start" }}
    >
      <h2 data-testid="page-header">Locations</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 15 }}>
        {locations.map((location: Location) => (
          <div
            key={location.id}
            data-testid={`location-${location.id}`}
            style={{
              display: "flex",
              flexDirection: "column",
              width: "calc(25% - 15px)",
            }}
          >
            <span style={{ fontSize: "20px" }}>{location.name}</span>
            <span style={{ fontSize: "14px" }}>{location.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
