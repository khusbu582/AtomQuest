export default function Navbar() {

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <h1 className="text-xl font-bold">
        Goal Tracker Portal
      </h1>

      <button
        className="bg-red-500 px-4 py-2 rounded"
        onClick={() => {
          localStorage.clear();
          window.location.reload();
        }}
      >
        Logout
      </button>
    </div>
  )
}