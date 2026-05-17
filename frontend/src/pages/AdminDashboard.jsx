import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function AdminDashboard() {

  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-10 bg-gray-100 min-h-screen">

          <h1 className="text-3xl font-bold mb-8">
            Admin Dashboard
          </h1>

          <div className="grid grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-bold">Employees</h2>
              <p className="text-4xl mt-4">24</p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-bold">Completed Goals</h2>
              <p className="text-4xl mt-4">15</p>
            </div>

            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-bold">Pending Approvals</h2>
              <p className="text-4xl mt-4">9</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}