import { useEffect, useRef } from "react";
import { Vehicle } from "../../types/vehicle";

interface Props {
  vehicles: Vehicle[];
}

const VehiclesMap: React.FC<Props> = ({ vehicles }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!(window as any).ymaps || !mapRef.current) return;

    (window as any).ymaps.ready(() => {
      const map = new (window as any).ymaps.Map(mapRef.current, {
        center: [59.9375, 30.3086],
        zoom: 10,
        controls: ["zoomControl", "typeSelector", "fullscreenControl"]
      });
      vehicles.forEach((v) => {
        if (v.latitude && v.longitude) {
          const placemark = new (window as any).ymaps.Placemark(
            [v.latitude, v.longitude],
            {
              hintContent: `${v.name} ${v.model}`,
              balloonContent: `${v.name} ${v.model}<br/>Год: ${v.year}<br/>Цена: ${v.price}`
            },
            {
              preset: "islands#blueCarIcon"
            }
          );
          map.geoObjects.add(placemark);
        }
      });
    });
  }, [vehicles]);

  return (
    <div
      ref={mapRef}
      style={{
        width: "70%",
        height: "500px",
        marginTop: "20px",
        borderRadius: "8px",
        overflow: "hidden"
      }}
    />
  );
};

export default VehiclesMap;
