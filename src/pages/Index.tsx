import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Dashboard } from "@/components/Dashboard";
import { RobotsScreen } from "@/components/RobotsScreen";
import { SitesScreen } from "@/components/SitesScreen";
import { CleaningOperationsScreen } from "@/components/CleaningOperationsScreen";
import { KPIsScreen } from "@/components/KPIsScreen";
import { AlertsScreen } from "@/components/AlertsScreen";
import { MaintenanceScreen } from "@/components/MaintenanceScreen";
import { ReportsScreen } from "@/components/ReportsScreen";
import { ComplianceScreen } from "@/components/ComplianceScreen";
import { AddOrganizationScreen } from "@/components/AddOrganizationScreen";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "robots":
        return <RobotsScreen />;
      case "sites":
        return <SitesScreen />;
      case "operations":
        return <CleaningOperationsScreen />;
      case "kpis":
        return <KPIsScreen />;
      case "alerts":
        return <AlertsScreen />;
      case "maintenance":
        return <MaintenanceScreen />;
      case "reports":
        return <ReportsScreen />;
      case "compliance":
        return <ComplianceScreen />;
      case "organization":
        return <AddOrganizationScreen />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen gradient-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="ml-64 min-h-screen p-6 transition-all duration-300">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
