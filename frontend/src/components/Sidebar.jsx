import {
  FaHome,
  FaUserGraduate,
  FaUserPlus,
  FaUsers,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const menu = [
    { icon: <FaHome />, text: "Dashboard" },
    { icon: <FaUserGraduate />, text: "Students" },
    { icon: <FaUserPlus />, text: "Add Student" },
    { icon: <FaUsers />, text: "Users" },
    { icon: <FaCog />, text: "Settings" },
    { icon: <FaSignOutAlt />, text: "Logout" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">🎓 StudentMS</h1>

      <nav className="space-y-2">
        {menu.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            {item.icon}
            <span>{item.text}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;