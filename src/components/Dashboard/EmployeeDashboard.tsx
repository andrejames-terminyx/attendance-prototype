import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import {
  Clock,
  Coffee,
  CalendarDays,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

interface EmployeeDashboardProps {
  employeeId?: string;
  employeeName?: string;
}

const EmployeeDashboard = ({
  employeeId = "1",
  employeeName = "John Doe",
}: EmployeeDashboardProps) => {
  const [clockedIn, setClockedIn] = useState(false);
  const [onBreak, setOnBreak] = useState(false);
  const [date, setDate] = useState<Date>(new Date());

  // Mock data for attendance history
  const attendanceHistory = [
    {
      date: "2023-06-01",
      clockIn: "09:00 AM",
      clockOut: "05:30 PM",
      breakTime: "45 min",
      status: "On Time",
    },
    {
      date: "2023-06-02",
      clockIn: "09:15 AM",
      clockOut: "05:45 PM",
      breakTime: "60 min",
      status: "Late",
    },
    {
      date: "2023-06-03",
      clockIn: "08:55 AM",
      clockOut: "05:00 PM",
      breakTime: "30 min",
      status: "On Time",
    },
    {
      date: "2023-06-04",
      clockIn: "09:00 AM",
      clockOut: "05:30 PM",
      breakTime: "45 min",
      status: "On Time",
    },
    {
      date: "2023-06-05",
      clockIn: "09:30 AM",
      clockOut: "06:00 PM",
      breakTime: "45 min",
      status: "Late",
    },
  ];

  const handleClockIn = () => {
    setClockedIn(true);
  };

  const handleClockOut = () => {
    setClockedIn(false);
    setOnBreak(false);
  };

  const handleBreakStart = () => {
    setOnBreak(true);
  };

  const handleBreakEnd = () => {
    setOnBreak(false);
  };

  return (
    <div className="bg-background p-6 h-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Employee Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {employeeName}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Time Tracking Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Time Tracking
            </CardTitle>
            <CardDescription>Track your work hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center space-y-4">
              <div className="text-4xl font-bold">
                {format(new Date(), "hh:mm a")}
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant={clockedIn ? "default" : "outline"}>
                  {clockedIn ? "Clocked In" : "Clocked Out"}
                </Badge>
                {clockedIn && (
                  <Badge variant={onBreak ? "destructive" : "outline"}>
                    {onBreak ? "On Break" : "Working"}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center space-x-2">
            {!clockedIn ? (
              <Button onClick={handleClockIn} className="w-full">
                <Clock className="mr-2 h-4 w-4" /> Clock In
              </Button>
            ) : (
              <Button
                onClick={handleClockOut}
                variant="destructive"
                className="w-full"
              >
                <Clock className="mr-2 h-4 w-4" /> Clock Out
              </Button>
            )}
            {clockedIn && !onBreak ? (
              <Button
                onClick={handleBreakStart}
                variant="outline"
                className="w-full"
              >
                <Coffee className="mr-2 h-4 w-4" /> Start Break
              </Button>
            ) : clockedIn && onBreak ? (
              <Button
                onClick={handleBreakEnd}
                variant="outline"
                className="w-full"
              >
                <Coffee className="mr-2 h-4 w-4" /> End Break
              </Button>
            ) : null}
          </CardFooter>
        </Card>

        {/* Status Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Today's Status
            </CardTitle>
            <CardDescription>Your current work status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Shift Time:</span>
                <span>09:00 AM - 05:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Clock In:</span>
                <span>
                  {clockedIn ? format(new Date(), "hh:mm a") : "Not clocked in"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Break Time:</span>
                <span>
                  {onBreak ? "On break" : clockedIn ? "No break taken" : "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Status:</span>
                <Badge variant={clockedIn ? "default" : "outline"}>
                  {clockedIn
                    ? onBreak
                      ? "On Break"
                      : "Working"
                    : "Not Working"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calendar Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-5 w-5" />
              Calendar
            </CardTitle>
            <CardDescription>Select a date to view history</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={(date) => date && setDate(date)}
              className="rounded-md border w-full"
            />
          </CardContent>
        </Card>
      </div>

      {/* Attendance History */}
      <div className="mt-6">
        <Tabs defaultValue="history">
          <TabsList>
            <TabsTrigger value="history">Attendance History</TabsTrigger>
            <TabsTrigger value="stats">Statistics</TabsTrigger>
          </TabsList>
          <TabsContent value="history" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  Attendance Records
                </CardTitle>
                <CardDescription>
                  Your attendance history for the past month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">Clock In</th>
                        <th className="text-left py-3 px-4">Clock Out</th>
                        <th className="text-left py-3 px-4">Break Time</th>
                        <th className="text-left py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceHistory.map((record, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-3 px-4">{record.date}</td>
                          <td className="py-3 px-4">{record.clockIn}</td>
                          <td className="py-3 px-4">{record.clockOut}</td>
                          <td className="py-3 px-4">{record.breakTime}</td>
                          <td className="py-3 px-4">
                            <Badge
                              variant={
                                record.status === "On Time"
                                  ? "default"
                                  : "destructive"
                              }
                            >
                              {record.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="stats" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Statistics</CardTitle>
                <CardDescription>
                  Your attendance metrics for the current month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      On Time Days
                    </div>
                    <div className="text-2xl font-bold">18</div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      Late Days
                    </div>
                    <div className="text-2xl font-bold">2</div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      Absent Days
                    </div>
                    <div className="text-2xl font-bold">0</div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      Total Work Hours
                    </div>
                    <div className="text-2xl font-bold">160</div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      Break Time
                    </div>
                    <div className="text-2xl font-bold">15h 30m</div>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="text-sm font-medium text-muted-foreground">
                      Attendance Rate
                    </div>
                    <div className="text-2xl font-bold">100%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
