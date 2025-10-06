import { useEffect, useState, useRef } from "react";
import { getVehicles } from "../api/vehiclesAPI.ts";
import { Vehicle } from "../types/vehicle";
import VehiclesList from "./VehiclesList/VehiclesList.tsx";
import VehicleForm from "./VehicleForm/VehicleForm.tsx";
import VehiclesMap from "./Map/VehiclesMap.tsx";

type SortField = "year" | "price" | null;

export default function Home() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [showMap, setShowMap] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getVehicles();
        setVehicles(data);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const openForm = (vehicle?: Vehicle) => {
    setEditingVehicle(vehicle || null);
    setShowForm(true);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  const handleCreateOrEdit = (vehicle: Vehicle) => {
    if (editingVehicle) {
      setVehicles(prev =>
        prev.map(v =>
          v.id === editingVehicle.id
            ? { ...v, name: vehicle.name, price: vehicle.price }
            : v
        )
      );
      setEditingVehicle(null);
    } else {
      const newVehicle = { ...vehicle, id: Date.now() };
      setVehicles(prev => [...prev, newVehicle]);
    }

    setShowForm(false);
  };

  const handleDelete = (id?: number) => {
    if (!id) return;
    if (!window.confirm("Вы уверены, что хотите удалить машину?")) return;
    setVehicles(prev => prev.filter(v => v.id !== id));
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else {
      setSortField(field);
      setSortAsc(true);
    }

    setVehicles(prev =>
      [...prev].sort((a, b) => {
        const valA = a[field!] ?? 0;
        const valB = b[field!] ?? 0;
        return sortAsc ? valA - valB : valB - valA;
      })
    );
  };

  if (loading) return <p className="loading-text">Загрузка...</p>;

  return (
    <div className="home-container">
      <div className="sort-buttons">
        <button className="sort-btn" onClick={() => handleSort("year")}>
          Год {sortField === "year" ? (sortAsc ? "⬆" : "⬇") : "⬍"}
        </button>
        <button className="sort-btn" onClick={() => handleSort("price")}>
          Цена {sortField === "price" ? (sortAsc ? "⬆" : "⬇") : "⬍"}
        </button>
      </div>

      {showForm && (
        <div className="vehicle-form-wrapper" ref={formRef}>
          <VehicleForm
            vehicle={editingVehicle || undefined}
            onSubmit={handleCreateOrEdit}
          />
        </div>
      )}

      <VehiclesList
        vehicles={vehicles}
        onEdit={openForm}
        onDelete={handleDelete}
        onCreate={() => openForm()}
      />

      <div className="map-toggle-wrapper">
        <button
          className="map-toggle-btn"
          onClick={() => setShowMap(prev => !prev)}
        >
          {showMap ? "Скрыть карту" : "Показать карту"}
        </button>
      </div>

      {showMap && <VehiclesMap vehicles={vehicles} />}
    </div>
  );
}
