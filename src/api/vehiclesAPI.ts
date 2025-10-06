import { Vehicle } from "../types/vehicle";

const BASE_URL = "https://ofc-test-01.tspb.su/test-task/vehicles";

export const getVehicles = async (): Promise<Vehicle[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error("Ошибка при загрузке");
  }
  return res.json();
};

export const createVehicle = async (vehicle: Omit<Vehicle, "id">): Promise<Vehicle> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(vehicle),
  });

  if (!res.ok) throw new Error("Ошибка при создании");
  return res.json();
};

export const updateVehicle = async (vehicle: Vehicle): Promise<Vehicle> => {
  const res = await fetch(`${BASE_URL}/${vehicle.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(vehicle),
  });
  if (!res.ok) throw new Error("Ошибка при редактировании");
  return res.json();
};

export const deleteVehicle = async (id: number): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Ошибка при удалении");
};
