import { useState } from "react";

export default function CheckinPage() {

  const [achievement, setAchievement] = useState("");

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Quarterly Check-in
      </h1>

      <div className="bg-white p-6 rounded shadow max-w-xl">

        <input
          type="number"
          placeholder="Achievement"
          className="w-full border p-3 rounded mb-4"
          onChange={(e) => setAchievement(e.target.value)}
        />

        <select className="w-full border p-3 rounded mb-4">
          <option>Not Started</option>
          <option>On Track</option>
          <option>Completed</option>
        </select>

        <textarea
          placeholder="Manager Comment"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="bg-green-600 text-white px-6 py-3 rounded">
          Submit Check-in
        </button>
      </div>
    </div>
  )
}