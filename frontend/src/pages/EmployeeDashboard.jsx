import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import GoalForm from "../components/GoalForm";

export default function EmployeeDashboard() {

  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-10 bg-gray-100 min-h-screen">

          <h1 className="text-3xl font-bold mb-8">
            Employee Dashboard
          </h1>

          <GoalForm />
        </div>
      </div>
    </div>
  )
}