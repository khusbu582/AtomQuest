import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function ManagerDashboard() {

  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />

        <div className="flex-1 p-10 bg-gray-100 min-h-screen">

          <h1 className="text-3xl font-bold mb-8">
            Manager Dashboard
          </h1>

          <div className="bg-white p-5 rounded shadow">

            <h2 className="text-2xl font-bold mb-4">
              Team Goals Approval
            </h2>

            <p>
              Goals submitted by employees will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}