import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StudentTable from "../components/StudentTable";

function Dashboard() {
  // State
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Dashboard statistics
  const totalStudents = students.length;

  const totalDepartments = new Set(
    students.map((student) => student.department)
  ).size;

  const studentsWithPhoto = students.filter(
    (student) => student.profileImage
  ).length;

  // Fetch students
  const fetchStudents = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/students?page=${page}`);

      setStudents(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever page changes
  useEffect(() => {
    fetchStudents();
  }, [page]);

  // Search
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">

          <div className="bg-blue-600 text-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold">
              Total Students
            </h3>
            <p className="text-4xl font-bold mt-2">
              {totalStudents}
            </p>
          </div>

          <div className="bg-green-600 text-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold">
              Departments
            </h3>
            <p className="text-4xl font-bold mt-2">
              {totalDepartments}
            </p>
          </div>

          <div className="bg-purple-600 text-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold">
              Students With Photo
            </h3>
            <p className="text-4xl font-bold mt-2">
              {studentsWithPhoto}
            </p>
          </div>

        </div>

        {/* Student Table */}
        <StudentTable
          students={filteredStudents}
          loading={loading}
          search={search}
          setSearch={setSearch}
          page={page}
          setPage={setPage}
          totalPages={totalPages}
          fetchStudents={fetchStudents}
        />

      </div>
    </div>
  );
}

export default Dashboard;