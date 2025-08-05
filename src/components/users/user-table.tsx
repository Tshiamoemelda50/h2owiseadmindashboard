import { useState, useEffect } from "react";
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
import { API_ENDPOINTS } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export function CustomerTable() {
	const { toast } = useToast();
	const [users, setUsers] = useState([]);
	const [selected, setSelected] = useState<number[]>([]);
	const [gender, setGender] = useState("All");
	const [area, setArea] = useState("All");
	const [status, setStatus] = useState("All");
	const [sort, setSort] = useState("name-asc");
	const [notifOpen, setNotifOpen] = useState(false);
	const [notifUser, setNotifUser] = useState(null);
	const [currentPage, setCurrentPage] = useState(1);
	const itemsPerPage = 10;

	async function fetchUsers() {
		try {
			const response = await fetch(API_ENDPOINTS.CUSTOMERS);
			const data = await response.json();
			const enrichedData = data.map((user) => ({
				...user,
				status: "Active",
				lastLogin: new Date().toLocaleString(),
			}));
			setUsers(enrichedData);
		} catch (error) {
			console.error("Failed to fetch users:", error);
		}
	}

	useEffect(() => {
		fetchUsers();
	}, []);

	useEffect(() => {
		const handleUserAdded = () => {
			fetchUsers(); // Refresh user list when a new user is added
		};

		window.addEventListener("userAdded", handleUserAdded);

		return () => {
			window.removeEventListener("userAdded", handleUserAdded);
		};
	}, []);

	const genderOptions = ["All", "Male", "Female"];
	const areaOptions = [
		"All",
		...Array.from(new Set(users.map((u) => u.area))),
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

	// Filtering
	let filteredUsers = users.filter((u) =>
		(gender === "All" || u.gender === gender) &&
		(area === "All" || u.area === area) &&
		(status === "All" || u.status === status)
	);

	// Sorting
	filteredUsers = [...filteredUsers].sort((a, b) => {
		if (sort === "name-asc") return a.full_name.localeCompare(b.full_name);
		if (sort === "name-desc") return b.full_name.localeCompare(a.full_name);
		if (sort === "login-asc") return new Date(a.lastLogin).getTime() - new Date(b.lastLogin).getTime();
		if (sort === "login-desc") return new Date(b.lastLogin).getTime() - new Date(a.lastLogin).getTime();
		return 0;
	});

	const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
	const paginatedUsers = filteredUsers.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage
	);

	const allSelected =
		selected.length === paginatedUsers.length &&
		paginatedUsers.length > 0;
	const isIndeterminate =
		selected.length > 0 && selected.length < paginatedUsers.length;

	const toggleSelectAll = () => {
		if (allSelected) setSelected([]);
		else setSelected(paginatedUsers.map((u) => u.id));
	};

	const toggleSelect = (id: number) => {
		setSelected((prev) =>
			prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
		);
	};

	const handleSendNotification = (user) => {
		setNotifUser(user);
		setNotifOpen(true);
	};

	const handleSend = async (title, body) => {
		if (!notifUser) return;
		try {
			const response = await fetch(API_ENDPOINTS.ADD_NOTIFICATION_FOR_CUSTOMER, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					customer_id: notifUser.id,
					title,
					body,
				}),
			});
			if (!response.ok) throw new Error("Failed to send notification");
			// Send push notification in the background
			fetch(API_ENDPOINTS.PUSH_NOTIFICATION, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					title,
					body,
					customer_id: notifUser.id,
				}),
			}).catch((err) => {
				console.error("Failed to send push notification:", err);
			});
			toast({ title: "Notification sent successfully", description: `Notification sent to ${notifUser.full_name}` });
		} catch (error) {
			console.error(error);
			toast({ title: "Failed to send notification", description: error.message, });
		}
	};

	const handleSendLoginDetails = async (user) => {
		try {
			const token = localStorage.getItem("authToken");
			if (!token) throw new Error("No authorization token found");
			const response = await fetch(API_ENDPOINTS.GENERATE_USER, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Authorization": `Bearer ${token}`,
				},
				body: JSON.stringify({ customer_id: user.id }),
			});
			if (!response.ok) throw new Error("Failed to send login details");
			toast({ title: "Login details sent", description: `Login details sent to ${user.full_name}` });
		} catch (error) {
			console.error(error);
			toast({ title: "Failed to send login details", description: error.message });
		}
	};

	const handlePageChange = (page) => {
		setCurrentPage(page);
	};

	return (
		<Card className="shadow-md">
			<CardHeader className="flex flex-row items-center justify-between">
				<div>
					<CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
						All Users
					</CardTitle>
					<CardDescription className="text-muted-foreground">
						Manage and review all registered users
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
										aria-label="Select all users"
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
							{paginatedUsers.map((user, idx) => (
								<tr
									key={user.id}
									className={`border-b ${
										idx % 2 === 0 ? "bg-background" : "bg-muted/10"
									} hover:bg-muted/50`}
								>
									<td className="py-3 px-4">
										<input
											type="checkbox"
											checked={selected.includes(user.id)}
											onChange={() => toggleSelect(user.id)}
											aria-label={`Select user ${user.full_name}`}
										/>
									</td>
									<td className="py-3 px-4">
										<div className="flex items-center gap-2">
											<div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold">
												{user.full_name.charAt(0)}
											</div>
											<span className="font-medium text-[#495057] dark:text-[#F8F9FA] flex items-center gap-2">
												{user.full_name}
											</span>
										</div>
									</td>
									<td className="py-3 px-4">{user.gender}</td>
									<td className="py-3 px-4">{user.area}</td>
									<td className="py-3 px-4">{user.email}</td>
									<td className="py-3 px-4">{user.phone}</td>
									<td className="py-3 px-4">
										<span
											className={`inline-flex items-center gap-1 ${
												user.status === "Active"
													? "text-success"
													: "text-muted-foreground"
											}`}
										>
											<span
												className={`w-2 h-2 rounded-full ${
													user.status === "Active"
														? "bg-success"
														: "bg-muted-foreground"
												}`}
											></span>
											<span className="text-xs font-semibold">
												{user.status}
											</span>
										</span>
									</td>
									<td className="py-3 px-4 text-muted-foreground">
										{user.lastLogin}
									</td>
									<td className="py-3 px-4 text-right">
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button size="icon" variant="ghost">
													<MoreVertical className="h-4 w-4" />
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end">
												<DropdownMenuItem onClick={() => handleSendNotification(user)}>
													Send Notification
												</DropdownMenuItem>
												<DropdownMenuItem onClick={() => handleSendLoginDetails(user)}>
													Send Login Details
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
				<div className="flex justify-between items-center mt-4">
					<span className="text-sm text-muted-foreground">
						Page {currentPage} of {totalPages}
					</span>
					<div className="flex gap-2">
						{Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
							<button
								key={page}
								onClick={() => handlePageChange(page)}
								className={`px-3 py-1 rounded-md text-sm ${
									page === currentPage
										? "bg-primary text-white"
										: "bg-muted text-muted-foreground"
								}`}
							>
								{page}
							</button>
						))}
					</div>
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
