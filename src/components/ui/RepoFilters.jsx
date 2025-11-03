import { useState } from "react";

export default function RepoFilters() {
  const [search, setSearch] = useState("");

  const languages = ["Todos", "JavaScript", "Python", "TypeScript"];

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

      {/* Search */}
      <input
        type="text"
        placeholder="Buscar repositorio..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/3 p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Filter */}
      <select className="p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary">
        {languages.map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>
    </div>
  );
}
