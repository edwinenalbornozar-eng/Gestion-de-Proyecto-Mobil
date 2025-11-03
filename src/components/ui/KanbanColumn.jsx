export default function KanbanColumn({ title, items, color }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow border border-borderLight">
      <h2 className={`font-semibold mb-4 text-sm px-2 py-1 rounded-lg border ${color}`}>
        {title}
      </h2>

      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-sm transition cursor-pointer">
            <h3 className="font-medium text-gray-800">{item.title}</h3>
            <p className="text-sm text-gray-500">Responsable: {item.owner}</p>

            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full"
                style={{ width: item.progress }}
              ></div>
            </div>

            <span className="text-xs text-gray-600">{item.progress}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
