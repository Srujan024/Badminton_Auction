export default function TeamCard({
  team,
  index,
  setCaptain,
  tierCount,
  minRequiredBudget,
  CAPTAIN_COST
}) {
  return (
    <div className="rounded-2xl shadow-2xl p-6 border-2 border-gray-300 bg-white hover:shadow-3xl transition-shadow duration-200">
  <h2 className="text-2xl font-bold mb-4 text-gray-800">{team.name}</h2>

      {/* Captain Section */}
      {!team.captainTier ? (
        <div className="mb-3">
          <p className="text-sm mb-1">Assign Captain</p>
          {Object.keys(CAPTAIN_COST).map(tier => (
            <button
              key={tier}
              className="mr-2 mb-1 px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
              onClick={() => setCaptain(index, tier)}
            >
              Tier {tier}
            </button>
          ))}
        </div>
      ) : (
        <p className="text-sm mb-3">
          Captain: <strong>Tier {team.captainTier}</strong>
        </p>
      )}

      {/* Core Stats */}
  <div className="text-base space-y-1 text-gray-700">
        <p>Players: <strong>{team.players.length} / 8</strong></p>
        <p>Tier A: {tierCount(team, "A")} / 2</p>
        <p>Tier B: {tierCount(team, "B")} / 3</p>
        <p>Tier C: {tierCount(team, "C")}</p>
        <p>Purse Remaining: <strong>{team.purse}</strong></p>
      </div>

      {/* Budget Safety */}
  <div className="mt-4 text-xs text-gray-500">
        Min budget to finish squad: {minRequiredBudget(team)}
      </div>

      {/* Players List */}
      {team.players.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-semibold text-gray-700">Players</p>
          <ul className="text-xs text-gray-600">
            {team.players.map((p, idx) => (
              <li key={idx}>
                {p.name} – Tier {p.tier} ({p.price})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
