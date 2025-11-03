import TeamCard from "../../components/ui/TeamCard";

const team = [
  { name: "Laura Martínez", role: "Project Manager", status: "Activo", photo: "https://i.pravatar.cc/100?img=12" },
  { name: "Carlos Gómez", role: "Full Stack Developer", status: "Remoto", photo: "https://i.pravatar.cc/100?img=32" },
  { name: "Ana Torres", role: "UX / UI Designer", status: "Activo", photo: "https://i.pravatar.cc/100?img=47" },
  { name: "David Ruiz", role: "Backend Engineer", status: "Offline", photo: "https://i.pravatar.cc/100?img=18" },
];

export default function Equipo() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900">Equipo</h1>
      <p className="text-gray-600 text-sm mb-6">Miembros del equipo del proyecto</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member) => (
          <TeamCard key={member.name} {...member} />
        ))}
      </div>
    </div>
  );
}
