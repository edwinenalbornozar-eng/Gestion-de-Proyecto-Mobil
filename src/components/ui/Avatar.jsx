export default function Avatar({ name }) {
  const initials = name.slice(0, 1);

  return (
    <div className="bg-primary text-white rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold">
      {initials}
    </div>
  );
}
