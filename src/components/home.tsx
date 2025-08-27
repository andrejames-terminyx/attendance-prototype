import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogOut, User, Settings } from "lucide-react";
import EmployeeDashboard from "./Dashboard/EmployeeDashboard";
import HRDashboard from "./Dashboard/HRDashboard";
import AdminDashboard from "./Dashboard/AdminDashboard";

interface HomeProps {
  userRole?: "employee" | "hr" | "admin";
  userName?: string;
  userEmail?: string;
}

const Home: React.FC<HomeProps> = ({
  userRole = "employee",
  userName = "John Doe",
  userEmail = "john.doe@company.com",
}) => {
  const [activeTab, setActiveTab] = useState<string>(userRole);

  const handleLogout = () => {
    // Placeholder for logout functionality
    console.log("User logged out");
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 border-r bg-card p-4 flex flex-col">
        <div className="flex items-center mb-8">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            A
          </div>
          <h1 className="ml-2 text-xl font-bold">AttendTrack</h1>
        </div>

        <nav className="flex-1">
          <ul className="space-y-2">
            <li>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setActiveTab(userRole)}
              >
                <User className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </li>
            <li>
              <Button variant="ghost" className="w-full justify-start">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </li>
          </ul>
        </nav>

        <div className="mt-auto pt-4 border-t">
          <div className="flex items-center mb-4">
            <Avatar className="h-9 w-9">
              <AvatarImage
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`}
                alt={userName}
              />
              <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="ml-2">
              <p className="text-sm font-medium">{userName}</p>
              <p className="text-xs text-muted-foreground">
                {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
              </p>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Log out
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="border-b bg-card p-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              {activeTab === "employee"
                ? "Employee Dashboard"
                : activeTab === "hr"
                  ? "HR Dashboard"
                  : "Admin Dashboard"}
            </h2>
            <div className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="p-6">
          {userRole === "admin" && (
            <Tabs
              defaultValue={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="mb-4">
                <TabsTrigger value="admin">Admin View</TabsTrigger>
                <TabsTrigger value="hr">HR View</TabsTrigger>
                <TabsTrigger value="employee">Employee View</TabsTrigger>
              </TabsList>
              <TabsContent value="admin">
                <AdminDashboard />
              </TabsContent>
              <TabsContent value="hr">
                <HRDashboard />
              </TabsContent>
              <TabsContent value="employee">
                <EmployeeDashboard />
              </TabsContent>
            </Tabs>
          )}

          {userRole === "hr" && (
            <Tabs
              defaultValue={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="mb-4">
                <TabsTrigger value="hr">HR View</TabsTrigger>
                <TabsTrigger value="employee">Employee View</TabsTrigger>
              </TabsList>
              <TabsContent value="hr">
                <HRDashboard />
              </TabsContent>
              <TabsContent value="employee">
                <EmployeeDashboard />
              </TabsContent>
            </Tabs>
          )}

          {userRole === "employee" && <EmployeeDashboard />}
        </main>
      </div>
    </div>
  );
};

export default Home;
