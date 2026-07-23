import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddStudent() {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
  name: "",
  age: "",
  department: "",
  email: "",
  image: null,
});
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("name", student.name);
  formData.append("age", student.age);
  formData.append("department", student.department);
  formData.append("email", student.email);
  formData.append("image", student.image);

  try {
    await api.post("/students", formData);

    toast.success("Student Added Successfully!");

    navigate("/dashboard");
  } catch (error) {
    console.error(error);
    toast.error("Failed to add student");
  }
};

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-5">
        Add Student
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full border p-2 rounded"
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full border p-2 rounded"
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          className="w-full border p-2 rounded"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          onChange={handleChange}
        />
        <input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setStudent({
      ...student,
      image: e.target.files[0],
    })
  }
/>
        <button
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          Add Student
        </button>

      </form>
    </div>
  );
}

export default AddStudent;