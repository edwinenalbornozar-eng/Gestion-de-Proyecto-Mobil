import KanbanColumn from "../../components/ui/KanbanColumn";

const proyectos = {
  planeacion: [
    { title: "CRM Corporativo", owner: "Carlos", progress: "30%" },
    { title: "Portal E-commerce", owner: "Laura", progress: "10%" }
  ],
  progreso: [
    { title: "Plataforma IA", owner: "Ana", progress: "55%" },
    { title: "API Node", owner: "David", progress: "70%" }
  ],
  completado: [
    { title: "Dashboard Vue", owner: "Jorge", progress: "100%" }
  ]
};

export default function Proyectos() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Proyectos</h1>
        <p className="text-gray-600 text-sm">Gestión de proyectos actuales</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KanbanColumn title="Planeación" items={proyectos.planeacion} color="bg-yellow-100 text-yellow-700 border-yellow-300" />
        <KanbanColumn title="En progreso" items={proyectos.progreso} color="bg-blue-100 text-blue-700 border-blue-300" />
        <KanbanColumn title="Completado" items={proyectos.completado} color="bg-green-100 text-green-700 border-green-300" />
      </div>
    </div>
  );
}
