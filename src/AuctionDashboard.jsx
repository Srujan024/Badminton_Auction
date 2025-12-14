import { useState } from "react";
import TeamCard from "./TeamCard";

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
    setTeams(prev =>
      prev.map((t, i) =>
        i !== index
          ? t
          : {
              ...t,
              captainTier: tier,
              purse: TOTAL_PURSE - CAPTAIN_COST[tier],
              players: [{ name: "Captain", tier, price: CAPTAIN_COST[tier] }]
            }
      )
    );
  }

  function tierCount(team, tier) {
    return team.players.filter(p => p.tier === tier).length;
  }

  function minRequiredBudget(team) {
    const remainingSlots = 8 - team.players.length;
    return remainingSlots * TIER_CONFIG.C.base;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Badminton League Auction – Main Dashboard
      </h1>

      {/* MAIN DASHBOARD GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
    }}>
        {teams.map((team, i) => (
          <TeamCard
            key={team.name}
            team={team}
            index={i}
            setCaptain={setCaptain}
            tierCount={tierCount}
            minRequiredBudget={minRequiredBudget}
            CAPTAIN_COST={CAPTAIN_COST}
          />
        ))}
      </div>
    </div>
  );
}