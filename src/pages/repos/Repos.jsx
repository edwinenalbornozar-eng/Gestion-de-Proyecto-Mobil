import RepoCard from "../../components/ui/RepoCard";
import RepoFilters from "../../components/ui/RepoFilters";

const repos = [
  { name: "crm-corporativo", language: "JavaScript", visibility: "Privado", lastCommit: "Hace 2 días" },
  { name: "plataforma-ia", language: "Python", visibility: "Público", lastCommit: "Hace 5 horas" },
  { name: "portal-ecommerce", language: "TypeScript", visibility: "Privado", lastCommit: "Hace 1 día" },
  { name: "app-movil-ventas", language: "Kotlin", visibility: "Público", lastCommit: "Hace 4 días" },
];

export default function Repos() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Repositorios</h1>
        <p className="text-gray-500">Proyectos de código del equipo</p>
      </header>

      <RepoFilters />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo) => (
          <RepoCard key={repo.name} {...repo} />
        ))}
      </div>
    </div>
  );
}
