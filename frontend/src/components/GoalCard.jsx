export default function GoalCard({ goal }) {

  return (
    <div className="border p-5 rounded shadow bg-white">

      <h2 className="text-xl font-bold mb-2">
        {goal.title}
      </h2>

      <p>{goal.description}</p>

      <div className="mt-3">
        <p>
          <strong>Target:</strong> {goal.target}
        </p>

        <p>
          <strong>Weightage:</strong> {goal.weightage}%
        </p>

        <p>
          <strong>Status:</strong> {goal.status}
        </p>
      </div>
    </div>
  )
}