import React, { useMemo, useState } from "react";
import carsData from "../data/cars";
import CarCard from "../components/CarCard";

export default function Home() {
  const [brand, setBrand] = useState("All");
  const [search, setSearch] = useState("");

  const brands = useMemo(
    () => ["All", ...Array.from(new Set(carsData.map(c => c.brand)))],
    []
  );

  const filtered = carsData.filter(c => {
    if (brand !== "All" && c.brand !== brand) return false;
    if (
      search &&
      !`${c.brand} ${c.model}`.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const cols =
    filtered.length >= 4
      ? "cols-4"
      : filtered.length === 3
      ? "cols-3"
      : "cols-2";

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "20px 0",
        }}
      >
        <h1>Enjoy Your Trip with Our Car</h1>

        
        <div className="filter-bar">
          <select value={brand} onChange={e => setBrand(e.target.value)}>
            {brands.map(b => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search model or brand"
          />
        </div>
      </div>

      <div className={`grid ${cols}`}>
        {filtered.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}
