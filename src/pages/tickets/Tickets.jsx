import TicketBoard from "../../components/ui/TicketBoard";
import TicketTable from "../../components/ui/TicketTable";

export default function Tickets() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Tickets</h1>
        <p className="text-gray-500">Gestión de incidencias del sistema</p>
      </header>

      {/* Kanban */}
      <TicketBoard />

      {/* Tabla */}
      <TicketTable />
    </div>
  );
}