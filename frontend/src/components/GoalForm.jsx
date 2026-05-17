import { useState } from "react";

    if (goal.weightage < 10) {
      return alert("Minimum weightage should be 10");
    }

    try {

      await API.post("/goals", goal);

      alert("Goal Submitted Successfully");

    } catch (error) {

      alert("Error creating goal");
    }
  

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-2xl font-bold mb-5">
        Create Goal
      </h2>

      <div className="space-y-4">

        <input
          type="text"
          placeholder="Goal Title"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setGoal({ ...goal, title: e.target.value })
          }
        />

        <textarea
          placeholder="Goal Description"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setGoal({ ...goal, description: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Target"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setGoal({ ...goal, target: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Weightage"
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setGoal({ ...goal, weightage: e.target.value })
          }
        />

        <select
          className="w-full border p-3 rounded"
          onChange={(e) =>
            setGoal({ ...goal, uom: e.target.value })
          }
        >
          <option>Numeric</option>
          <option>%</option>
          <option>Timeline</option>
          <option>Zero</option>
        </select>

        <button
          className="bg-blue-600 text-white px-6 py-3 rounded"
          onClick={submitGoal}
        >
          Submit Goal
        </button>
      </div>
    </div>
  )
