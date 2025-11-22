'use client';
import { CookDashboard } from "@/components/dashboard/cook-dashboard";
import { useContext } from "react";
import { CookDashboardContext } from "./layout";


export default function DashboardPage() {
  const { listings } = useContext(CookDashboardContext);

  return <CookDashboard listings={listings} />;
}
