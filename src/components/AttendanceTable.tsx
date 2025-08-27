import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: Date;
  clockIn: string;
  clockOut: string | null;
  breakStart: string | null;
  breakEnd: string | null;
  status: "present" | "late" | "absent" | "holiday" | "vacation" | "sick";
  shiftStart: string;
  shiftEnd: string;
  totalHours: number | null;
  breakDuration: number | null;
}

interface AttendanceTableProps {
  records?: AttendanceRecord[];
  userRole?: "employee" | "hr" | "admin";
  employeeId?: string;
  onExport?: (format: "csv" | "pdf") => void;
}

const AttendanceTable = ({
  records = defaultRecords,
  userRole = "employee",
  employeeId = "",
  onExport = () => {},
}: AttendanceTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({ from: undefined, to: undefined });

  // Filter records based on search term, status filter, and date range
  const filteredRecords = records.filter((record) => {
    // Filter by employee name if HR or admin
    const nameMatch =
      userRole === "employee"
        ? true
        : record.employeeName.toLowerCase().includes(searchTerm.toLowerCase());

    // Filter by status
    const statusMatch =
      statusFilter === "all" ? true : record.status === statusFilter;

    // Filter by date range
    const dateMatch = !dateRange.from
      ? true
      : dateRange.from && !dateRange.to
        ? record.date >= dateRange.from
        : record.date >= dateRange.from &&
          record.date <= (dateRange.to || new Date());

    // For employee view, only show their own records
    const employeeMatch =
      userRole === "employee" ? record.employeeId === employeeId : true;

    return nameMatch && statusMatch && dateMatch && employeeMatch;
  });

  // Pagination
  const recordsPerPage = 10;
  const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage,
  );

  // Status badge color mapping
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "present":
        return "secondary";
      case "late":
        return "default";
      case "absent":
        return "destructive";
      case "holiday":
        return "outline";
      case "vacation":
        return "outline";
      case "sick":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="w-full bg-background p-4 rounded-lg border">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
        <h2 className="text-xl font-semibold">Attendance Records</h2>

        <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
          {/* Search input - only for HR and admin */}
          {userRole !== "employee" && (
            <Input
              placeholder="Search by employee name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-64"
            />
          )}

          {/* Status filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="present">Present</SelectItem>
              <SelectItem value="late">Late</SelectItem>
              <SelectItem value="absent">Absent</SelectItem>
              <SelectItem value="holiday">Holiday</SelectItem>
              <SelectItem value="vacation">Vacation</SelectItem>
              <SelectItem value="sick">Sick</SelectItem>
            </SelectContent>
          </Select>

          {/* Date range picker */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full md:w-auto">
                <Calendar className="mr-2 h-4 w-4" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, y")} -{" "}
                      {format(dateRange.to, "LLL dd, y")}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, y")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <CalendarComponent
                mode="range"
                selected={dateRange}
                onSelect={setDateRange}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          {/* Export buttons */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onExport("csv")}>
              Export CSV
            </Button>
            <Button variant="outline" onClick={() => onExport("pdf")}>
              Export PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Attendance table */}
      <div className="border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              {userRole !== "employee" && <TableHead>Employee</TableHead>}
              <TableHead>Date</TableHead>
              <TableHead>Clock In</TableHead>
              <TableHead>Clock Out</TableHead>
              <TableHead>Break Start</TableHead>
              <TableHead>Break End</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Shift</TableHead>
              <TableHead>Hours Worked</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedRecords.length > 0 ? (
              paginatedRecords.map((record) => (
                <TableRow key={record.id}>
                  {userRole !== "employee" && (
                    <TableCell>{record.employeeName}</TableCell>
                  )}
                  <TableCell>{format(record.date, "MMM dd, yyyy")}</TableCell>
                  <TableCell>{record.clockIn || "-"}</TableCell>
                  <TableCell>{record.clockOut || "-"}</TableCell>
                  <TableCell>{record.breakStart || "-"}</TableCell>
                  <TableCell>{record.breakEnd || "-"}</TableCell>
                  <TableCell>
                    <Badge
                      variant={getStatusBadgeVariant(record.status) as any}
                    >
                      {record.status.charAt(0).toUpperCase() +
                        record.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {record.shiftStart} - {record.shiftEnd}
                  </TableCell>
                  <TableCell>
                    {record.totalHours !== null ? `${record.totalHours}h` : "-"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={userRole === "employee" ? 8 : 9}
                  className="text-center py-4"
                >
                  No attendance records found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  className={
                    currentPage === 1 ? "pointer-events-none opacity-50" : ""
                  }
                />
              </PaginationItem>

              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                // Show pages around current page
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <PaginationItem key={pageNum}>
                    <PaginationLink
                      isActive={currentPage === pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </PaginationLink>
                  </PaginationItem>
                );
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

// Sample data for preview
const defaultRecords: AttendanceRecord[] = [
  {
    id: "1",
    employeeId: "emp001",
    employeeName: "John Doe",
    date: new Date(2023, 5, 1),
    clockIn: "09:00 AM",
    clockOut: "05:30 PM",
    breakStart: "12:00 PM",
    breakEnd: "01:00 PM",
    status: "present",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: 7.5,
    breakDuration: 1,
  },
  {
    id: "2",
    employeeId: "emp001",
    employeeName: "John Doe",
    date: new Date(2023, 5, 2),
    clockIn: "09:15 AM",
    clockOut: "05:45 PM",
    breakStart: "12:30 PM",
    breakEnd: "01:15 PM",
    status: "late",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: 7.5,
    breakDuration: 0.75,
  },
  {
    id: "3",
    employeeId: "emp002",
    employeeName: "Jane Smith",
    date: new Date(2023, 5, 1),
    clockIn: "08:45 AM",
    clockOut: "05:00 PM",
    breakStart: "12:00 PM",
    breakEnd: "12:45 PM",
    status: "present",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: 7.5,
    breakDuration: 0.75,
  },
  {
    id: "4",
    employeeId: "emp002",
    employeeName: "Jane Smith",
    date: new Date(2023, 5, 2),
    clockIn: null,
    clockOut: null,
    breakStart: null,
    breakEnd: null,
    status: "sick",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: null,
    breakDuration: null,
  },
  {
    id: "5",
    employeeId: "emp003",
    employeeName: "Robert Johnson",
    date: new Date(2023, 5, 1),
    clockIn: null,
    clockOut: null,
    breakStart: null,
    breakEnd: null,
    status: "vacation",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: null,
    breakDuration: null,
  },
  {
    id: "6",
    employeeId: "emp003",
    employeeName: "Robert Johnson",
    date: new Date(2023, 5, 2),
    clockIn: "09:05 AM",
    clockOut: "05:10 PM",
    breakStart: "12:15 PM",
    breakEnd: "01:00 PM",
    status: "present",
    shiftStart: "09:00 AM",
    shiftEnd: "05:00 PM",
    totalHours: 7.25,
    breakDuration: 0.75,
  },
];

export default AttendanceTable;
