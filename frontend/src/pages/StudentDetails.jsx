import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function StudentDetails() {
  const { id } = useParams();

  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await api.get(`/students/${id}`);
        setStudent(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStudent();
  }, [id]);

  if (!student) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-8">

      <div className="flex flex-col items-center">

        {student.profileImage ? (
          <img
            src={student.profileImage}
            alt={student.name}
            className="w-36 h-36 rounded-full object-cover mb-4"
          />
        ) : (
          <div className="w-36 h-36 rounded-full bg-gray-300 flex items-center justify-center mb-4">
            No Image
          </div>
        )}

        <h2 className="text-3xl font-bold">
          {student.name}
        </h2>

      </div>

      <div className="mt-8 space-y-4">

        <p><strong>Age:</strong> {student.age}</p>

        <p><strong>Department:</strong> {student.department}</p>

        <p><strong>Email:</strong> {student.email}</p>

      </div>

      <Link
        to="/dashboard"
        className="inline-block mt-8 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
      >
        Back
      </Link>

    </div>
  );
}

export default StudentDetails;