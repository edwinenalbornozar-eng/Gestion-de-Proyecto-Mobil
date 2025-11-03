export default function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="h-2 bg-purple-600 rounded-full"
        style={{ width: value }}
      />
    </div>
  );
}
