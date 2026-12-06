
function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <Icon size={22} className="text-blue-600" />
      </div>

      <h2 className="text-3xl font-bold mt-4">{value}</h2>
      <p className="text-sm text-gray-500 mt-2">{description}</p>
    </div>
  );
}

export default StatCard;
