import { useState } from "react";

const TEAMS = [
  "Team A","Team B","Team C","Team D",
  "Team E","Team F","Team G","Team H"
];

const TIER_CONFIG = {
  A: { label: "Tier A (Elite)", base: 12000, max: 2 },
  B: { label: "Tier B (Advanced)", base: 7000, max: 3 },
  C: { label: "Tier C (Intermediate)", base: 3000, max: 8 }
};

const CAPTAIN_COST = { A: 15000, B: 10000, C: 6000 };
const TOTAL_PURSE = 60000;

export default function AuctionDashboard() {
  const [teams, setTeams] = useState(() =>
    TEAMS.map(name => ({
      name,
      captainTier: null,
      purse: TOTAL_PURSE,
      players: []
    }))
  );

  function setCaptain(index, tier) {
    setTeams(prev => prev.map((t, i) => {
      if (i !== index) return t;
      return {
        ...t,
        captainTier: tier,
        purse: TOTAL_PURSE - CAPTAIN_COST[tier],
        players: [{ name: "Captain", tier, price: CAPTAIN_COST[tier] }]
      };
    }));
  }

  function addPlayer(index, name, tier, price) {
    setTeams(prev => prev.map((t, i) => {
      if (i !== index) return t;
      return {
        ...t,
        purse: t.purse - price,
        players: [...t.players, { name, tier, price }]
      };
    }));
  }

  function tierCount(team, tier) {
    return team.players.filter(p => p.tier === tier).length;
  }

  function isTierEligible(team, tier) {
    if (tier === "C") return team.players.length < 8;
    return tierCount(team, tier) < TIER_CONFIG[tier].max;
  }

  function minRequiredBudget(team) {
    const remainingSlots = 8 - team.players.length;
    return remainingSlots * TIER_CONFIG.C.base;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Badminton League Auction Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {teams.map((team, i) => (
          <div key={team.name} className="rounded-2xl shadow p-4">
            <h2 className="text-xl font-semibold">{team.name}</h2>

            {!team.captainTier && (
              <div className="mt-2">
                <p className="text-sm mb-1">Assign Captain</p>
                {Object.keys(CAPTAIN_COST).map(tier => (
                  <button key={tier}
                    className="mr-2 px-3 py-1 rounded bg-gray-200"
                    onClick={() => setCaptain(i, tier)}>
                    {tier}
                  </button>
                ))}
              </div>
            )}

            <p className="mt-2">Purse Remaining: <strong>{team.purse}</strong></p>

            <div className="text-sm mt-1">
              Tier A: {tierCount(team,"A")} / 2 | 
              Tier B: {tierCount(team,"B")} / 3 | 
              Total Players: {team.players.length} / 8
            </div>

            <div className="mt-3">
              <p className="font-medium">Players</p>
              <ul className="text-sm">
                {team.players.map((p, idx) => (
                  <li key={idx}>{p.name} – {p.tier} ({p.price})</li>
                ))}
              </ul>
            </div>

            <div className="mt-3 text-xs text-gray-600">
              Min budget to complete squad: {minRequiredBudget(team)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
