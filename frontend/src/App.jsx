import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDetails from "./pages/StudentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
         path="/add-student"
         element={
         <ProtectedRoute>
           <AddStudent />
         </ProtectedRoute>
        }
        />
        <Route
        path="/edit-student/:id"
        element={
        <ProtectedRoute>
        <EditStudent />
        </ProtectedRoute>
        }
        />
        <Route
  path="/student/:id"
  element={
    <ProtectedRoute>
      <StudentDetails />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;