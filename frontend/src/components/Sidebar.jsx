export default function Sidebar() {

  return (
    <div className="w-60 bg-gray-800 text-white h-screen p-5">

      <h2 className="text-2xl font-bold mb-5">
        Dashboard
      </h2>

      <ul className="space-y-4">
        <li>Goals</li>
        <li>Quarterly Checkins</li>
        <li>Reports</li>
      </ul>
    </div>
  )
}