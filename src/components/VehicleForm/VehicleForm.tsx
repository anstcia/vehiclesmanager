import React, { useState, useEffect } from "react";
import { Vehicle } from "../../types/vehicle";


interface Props {
  vehicle?: Vehicle;
  onSubmit: (vehicle: Vehicle) => void;
}

const VehicleForm: React.FC<Props> = ({ vehicle, onSubmit }) => {
  const isEdit = !!vehicle;

  const [form, setForm] = useState<Vehicle>({
    name: "",
    model: "",
    year: 0,
    color: "",
    price: 0,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit && vehicle) {
      setForm({ ...vehicle });
    }
  }, [vehicle, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === "year" || name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price || (!isEdit && (!form.model || !form.year))) {
      alert("Заполните все поля");
      return;
    }

    setLoading(true);
    try {
      onSubmit(form);
      if (!isEdit) {
        setForm({ name: "", model: "", year: 0, color: "", price: 0 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      width: "100%",
      maxWidth: "600px",
      backgroundColor: "#f0f8ff",
      marginBottom: "30px"
      
    }}>
      <input
        name="name"
        placeholder="Название"
        value={form.name}
        onChange={handleChange}
        required
        style={{ padding: "10px", borderRadius: "4px", border: "1px solid #aaa" }}
      />
      
      {!isEdit && (
        <>
          <input
            name="model"
            placeholder="Модель"
            value={form.model}
            onChange={handleChange}
            required
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #aaa" }}
          />
          <input
            name="year"
            type="number"
            placeholder="Год"
            value={form.year || ""}
            onChange={handleChange}
            required
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #aaa" }}
          />
          <input
            name="color"
            placeholder="Цвет"
            value={form.color}
            onChange={handleChange}
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid #aaa" }}
          />
        </>
      )}

      <input
        name="price"
        type="number"
        placeholder="Цена"
        value={form.price || ""}
        onChange={handleChange}
        required
        style={{ padding: "10px", borderRadius: "4px", border: "1px solid #aaa" }}
      />

      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "10px",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "#fff",
          fontWeight: 600,
          cursor: "pointer",
          transition: "background-color 0.2s"
        }}
      >
        {loading ? "Сохраняем..." : isEdit ? "Сохранить" : "Создать машину"}
      </button>
    </form>
  );
};

export default VehicleForm;
