function StatsCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex items-center justify-between hover:shadow-2xl transition duration-300">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-3xl font-bold mt-2">{value}</h2>
      </div>

      <div className={`${color} text-white p-4 rounded-full text-3xl`}>
        {icon}
      </div>
    </div>
  );
}

export default StatsCard;