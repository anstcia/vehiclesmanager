import React from "react";
import { Vehicle } from "../../types/vehicle";

interface Props {
  vehicles: Vehicle[];
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (id?: number) => void;
  onCreate: () => void;
}

const VehiclesList: React.FC<Props> = ({ vehicles, onEdit, onDelete, onCreate }) => {
  return (
    <main>
      {vehicles.map(vehicle => (
        <div key={vehicle.id} className="item">
          <div className="icons">
            <span onClick={() => onEdit(vehicle)} title="Редактировать">✎</span>
            <span onClick={() => onDelete(vehicle.id)} title="Удалить">✖</span>
          </div>
          <h3>{vehicle.name} {vehicle.model}</h3>
          <p>Год: {vehicle.year}</p>
          <p>Цена: {vehicle.price}</p>
        </div>
      ))}

      <div className="item create" onClick={onCreate}>+</div>
    </main>
  );
};

export default VehiclesList;
