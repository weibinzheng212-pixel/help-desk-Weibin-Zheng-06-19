import { StatsPanel } from "./StatsPanel";
import { RecentActivity } from "./RecentActivity";
import styles from "./Dashboard.module.css";
import { useEffect, useState } from "react";
import type { DashboardStats } from "../types/dashboard.types";
import type { Ticket } from "../../tickets/types/ticket.types";
import axios from "axios";

// http://localhost:4000/api/stats
// http://localhost:4000/api/stats/recent

export function Dashboard() {
  // 🔴 TODO:
  // 1. use "fetch" to get data from http://localhost:4000/api/stats and http://localhost:4000/api/stats/recent
  // 2. display the stats and recent activity data
  // 3. handle loading and error states
  // Bonus: extract the data fetching logic into dashboardApi.ts
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const[tickets, setTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<String>("");
  const[isLoading, setIsLoading] = useState(true);

useEffect(()=>{
  // promise all, axios to fetch multiple apis
  const fetchStats = async () => {
    try {
      setIsLoading(true);
      const resStats = await fetch("http://localhost:4000/api/stats");
      const dataStats = await resStats.json();
      
      const resRecent = await axios.get("http://localhost:4000/api/stats/recent");


      setStats(dataStats.data);
      setTickets(resRecent.data);
      console.log(resRecent);

      // console.log(dataStats);
      
    } catch (error) {
      setError("could not fetch data");

      
    } finally{
      setIsLoading(false);

    }
  }

  fetchStats();
},[])

// if data is loading print a loading statement

if(isLoading){
  return <div>Loading stats ...</div>
}

if(error){
  return <div>{error}</div>
}








  return (
    <div className={styles.dashboard}>
      <h1>Dashboard</h1>
      <StatsPanel stats={stats} />
      <RecentActivity tickets={tickets} />
    </div>
  );
}
