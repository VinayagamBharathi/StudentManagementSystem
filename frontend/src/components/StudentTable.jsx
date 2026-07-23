import { Link } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

function StudentTable({
  students,
  loading,
  search,
  setSearch,
  page,
  setPage,
  totalPages,
  fetchStudents,
}) {

  const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Delete Student?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {

      await api.delete(`/students/${id}`);

      toast.success("Student deleted successfully!");

      await fetchStudents();

    } catch (error) {

      console.error(error);

      toast.error("Failed to delete student");
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="text-2xl font-bold mb-4">Students</h2>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Students
        </h2>

        <div className="flex gap-3">

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2"
          />

          <Link
            to="/add-student"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            + Add Student
          </Link>

        </div>

      </div>

      <table className="w-full border border-gray-300">

        <thead className="bg-blue-600 text-white">

          <tr>
            <th className="p-3">Photo</th>
            <th className="p-3">Name</th>
            <th className="p-3">Age</th>
            <th className="p-3">Department</th>
            <th className="p-3">Email</th>
            <th className="p-3">Actions</th>
          </tr>

        </thead>

        <tbody>

          {students.map((student) => (

            <tr
              key={student._id}
              className="border-b hover:bg-gray-100"
            >

              <td className="p-3">
                {student.profileImage ? (
                  <img
                    src={student.profileImage}
                    alt={student.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                    N/A
                  </div>
                )}
              </td>

              <td className="p-3">
  <Link
    to={`/student/${student._id}`}
    className="text-blue-600 hover:underline font-medium"
  >
    {student.name}
  </Link>
</td>

              <td className="p-3">{student.age}</td>

              <td className="p-3">{student.department}</td>

              <td className="p-3">{student.email}</td>

              <td className="p-3 space-x-2">

                <Link
                  to={`/edit-student/${student._id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(student._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <div className="flex justify-between items-center mt-6">

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="bg-gray-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <span className="font-semibold">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default StudentTable;