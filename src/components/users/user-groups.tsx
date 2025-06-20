import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Users, UserCheck, Shield, Wrench, User } from "lucide-react";

const groups = [
	{ name: "Admins", count: 5, percentage: 10, icon: Shield },
	{ name: "Technicians", count: 15, percentage: 30, icon: Wrench },
	{ name: "Customers", count: 30, percentage: 60, icon: User },
];

export function UserGroups() {
	return (
		<Card className="shadow-md">
			<CardHeader>
				<CardTitle className="text-base font-extrabold tracking-wide text-[#0077B6] dark:text-[#CAF0F8] flex items-center gap-1">
					User Groups
				</CardTitle>
				<CardDescription className="text-muted-foreground">
					Distribution of users by group
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6 pt-2 pb-4">
				{groups.map((group) => (
					<div key={group.name} className="space-y-2">
						<div className="flex justify-between items-center">
							<div className="flex items-center gap-2">
								<group.icon className="h-4 w-4 text-muted-foreground" />
								<span className="font-medium">{group.name}</span>
							</div>
							<span className="text-muted-foreground">
								{group.count} users
							</span>
						</div>
						<Progress value={group.percentage} className="h-2" />
					</div>
				))}
			</CardContent>
		</Card>
	);
}
