import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MoreVertical,
  Mail,
  User,
  Filter,
  ChevronDown,
} from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { SendNotificationModal } from "./send-notification-modal";

const technicians = [
  {
    id: 1,
    name: "Thabo Nkosi",
    email: "thabo@example.com",
    gender: "Male",
    area: "KaMagugu",
    phone: "123-456-7890",
    status: "Active",
    lastLogin: "Today at 10:30 AM",
    avatar: "T",
  },
  {
    id: 2,
    name: "Lindiwe Mokoena",
    email: "lindiwe@example.com",
    gender: "Female",
    area: "West Acres",
    phone: "987-654-3210",
    status: "Active",
    lastLogin: "Yesterday at 3:45 PM",
    avatar: "L",
  },
];

const genderOptions = ["All", "Male", "Female"];
const areaOptions = [
  "All",
  ...Array.from(new Set(technicians.map((t) => t.area))),
];
const statusOptions = ["All", "Active", "Inactive"];
const sortOptions = [
  { label: "Name (A-Z)", value: "name-asc" },
  { label: "Name (Z-A)", value: "name-desc" },
  { label: "Last Login (Newest)", value: "login-desc" },
  { label: "Last Login (Oldest)", value: "login-asc" },
];

function compareLogin(a, b, asc = true) {
  return asc
    ? a.lastLogin.localeCompare(b.lastLogin)
    : b.lastLogin.localeCompare(a.lastLogin);
}

export function TechnicianTable() {
  const [selected, setSelected] = useState<number[]>([]);
  const [gender, setGender] = useState("All");
  const [area, setArea] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("name-asc");
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifUser, setNotifUser] = useState(null);

  // Filtering
  let filteredTechnicians = technicians.filter((t) =>
    (gender === "All" || t.gender === gender) &&
    (area === "All" || t.area === area) &&
    (status === "All" || t.status === status)
  );

  // Sorting
  filteredTechnicians = [...filteredTechnicians].sort((a, b) => {
    if (sort === "name-asc") return a.name.localeCompare(b.name);
    if (sort === "name-desc") return b.name.localeCompare(a.name);
    if (sort === "login-asc") return compareLogin(a, b, true);
    if (sort === "login-desc") return compareLogin(a, b, false);
    return 0;
  });

  const allSelected =
    selected.length === filteredTechnicians.length &&
    filteredTechnicians.length > 0;
  const isIndeterminate =
    selected.length > 0 && selected.length < filteredTechnicians.length;

  const toggleSelectAll = () => {
    if (allSelected) setSelected([]);
    else setSelected(filteredTechnicians.map((t) => t.id));
  };

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const handleSendNotification = (technician) => {
    setNotifUser(technician);
    setNotifOpen(true);
  };

  const handleSend = async (title, body) => {
    // TODO: Implement actual notification logic here
    console.log(`Send notification to ${notifUser?.name}:`, title, body);
  };

  return (
    <Card className="shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
            Technicians
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Manage and review all registered technicians
          </CardDescription>
        </div>
        <div className="space-x-2">
          <Button variant="outline" size="sm" disabled={selected.length === 0}>
            <Mail className="h-4 w-4 mr-2" />
            Email Selected
          </Button>
          <Button variant="outline" size="sm">
            <User className="h-4 w-4 mr-2" />
            Bulk Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-2 pb-4">
        {/* Filters and Sort */}
        <div className="flex flex-wrap gap-3 mb-4 items-center">
          <div className="flex items-center gap-4">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <label className="text-xs text-muted-foreground font-semibold flex flex-col">
              Gender
              <select
                className="border rounded px-2 py-1 text-sm bg-background dark:bg-[#1a1a1a]"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                {genderOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs text-muted-foreground font-semibold flex flex-col">
              Area
              <select
                className="border rounded px-2 py-1 text-sm bg-background dark:bg-[#1a1a1a]"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                {areaOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs text-muted-foreground font-semibold flex flex-col">
              Status
              <select
                className="border rounded px-2 py-1 text-sm bg-background dark:bg-[#1a1a1a]"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="text-xs text-muted-foreground font-semibold flex flex-col">
              Sort by
              <select
                className="border rounded px-2 py-1 text-sm bg-background dark:bg-[#1a1a1a]"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="py-3 px-4">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => {
                      if (el) el.indeterminate = isIndeterminate;
                    }}
                    onChange={toggleSelectAll}
                    aria-label="Select all technicians"
                  />
                </th>
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Gender</th>
                <th className="text-left py-3 px-4">Area</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Phone Number</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Last Login</th>
                <th className="text-right py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTechnicians.map((technician, idx) => (
                <tr
                  key={technician.id}
                  className={`border-b ${
                    idx % 2 === 0 ? "bg-background" : "bg-muted/10"
                  } hover:bg-muted/50`}
                >
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(technician.id)}
                      onChange={() => toggleSelect(technician.id)}
                      aria-label={`Select technician ${technician.name}`}
                    />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold">
                        {technician.avatar}
                      </div>
                      <span className="font-medium text-[#495057] dark:text-[#F8F9FA] flex items-center gap-2">
                        {technician.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{technician.gender}</td>
                  <td className="py-3 px-4">{technician.area}</td>
                  <td className="py-3 px-4">{technician.email}</td>
                  <td className="py-3 px-4">{technician.phone}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        technician.status === "Active"
                          ? "text-success"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          technician.status === "Active"
                            ? "bg-success"
                            : "bg-muted-foreground"
                        }`}
                      ></span>
                      <span className="text-xs font-semibold">
                        {technician.status}
                      </span>
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">
                    {technician.lastLogin}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleSendNotification(technician)}>
                          Send Notification
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled>Edit</DropdownMenuItem>
                        <DropdownMenuItem disabled>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SendNotificationModal
          open={notifOpen}
          onClose={() => setNotifOpen(false)}
          user={notifUser}
          onSend={handleSend}
        />
      </CardContent>
    </Card>
  );
}
