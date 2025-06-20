import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreVertical, Mail, User } from "lucide-react";

const users = [
	{
		id: 1,
		name: "Unathi Mtolo",
		email: "unathi@example.com",
		gender: "Female",
		area: "KaMagugu",
		role: "Admin",
		status: "Active",
		lastLogin: "Today at 10:30 AM",
		avatar: "U",
	},
	{
		id: 2,
		name: "John Smith",
		email: "john@example.com",
		gender: "Male",
		area: "West Acres",
		role: "User",
		status: "Active",
		lastLogin: "Yesterday at 3:45 PM",
		avatar: "J",
	},
	{
		id: 3,
		name: "Sarah Johnson",
		email: "sarah@example.com",
		gender: "Female",
		area: "Stonehenge",
		role: "Manager",
		status: "Active",
		lastLogin: "Apr 20, 2023 at 9:15 AM",
		avatar: "S",
	},
	{
		id: 4,
		name: "Michael Brown",
		email: "michael@example.com",
		gender: "Male",
		area: "Whiteriver",
		role: "User",
		status: "Inactive",
		lastLogin: "Mar 15, 2023 at 11:20 AM",
		avatar: "M",
	},
	{
		id: 5,
		name: "Emily Wilson",
		email: "emily@example.com",
		gender: "Female",
		area: "KaMagugu",
		role: "User",
		status: "Active",
		lastLogin: "Today at 8:05 AM",
		avatar: "E",
	},
];

export function UserTable() {
	const [selected, setSelected] = useState<number[]>([]);

	const allSelected = selected.length === users.length && users.length > 0;
	const isIndeterminate = selected.length > 0 && selected.length < users.length;

	const toggleSelectAll = () => {
		if (allSelected) setSelected([]);
		else setSelected(users.map((u) => u.id));
	};

	const toggleSelect = (id: number) => {
		setSelected((prev) =>
			prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
		);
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
								<th className="text-left py-3 px-4">Role</th>
								<th className="text-left py-3 px-4">Status</th>
								<th className="text-left py-3 px-4">Last Login</th>
								<th className="text-right py-3 px-4">Actions</th>
							</tr>
						</thead>
						<tbody>
							{users.map((user, idx) => (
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
											aria-label={`Select user ${user.name}`}
										/>
									</td>
									<td className="py-3 px-4">
										<div className="flex items-center gap-2">
											<div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold">
												{user.avatar}
											</div>
											<span className="font-medium text-[#495057] dark:text-[#F8F9FA] flex items-center gap-2">
												{user.name}
											</span>
										</div>
									</td>
									<td className="py-3 px-4">{user.gender}</td>
									<td className="py-3 px-4">{user.area}</td>
									<td className="py-3 px-4">{user.email}</td>
									<td className="py-3 px-4">
										<span
											className={`px-2 py-1 rounded-full text-xs font-semibold ${
												user.role === "Admin"
													? "bg-primary/20 text-primary"
													: user.role === "Manager"
													? "bg-warning/20 text-warning"
													: "bg-secondary text-secondary-foreground"
											}`}
										>
											{user.role}
										</span>
									</td>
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
										<Button size="icon" variant="ghost">
											<MoreVertical className="h-4 w-4" />
										</Button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</CardContent>
		</Card>
	);
}
