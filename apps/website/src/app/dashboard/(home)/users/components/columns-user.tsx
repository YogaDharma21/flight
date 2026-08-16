import type { User } from "@prisma/client";
import type { ColumnDef } from "@tanstack/react-table";

export type UserColumn = Pick<
	User,
	"id" | "name" | "email" | "role" | "passport"
>;

export const columns: ColumnDef<UserColumn>[] = [
	{
		accessorKey: "name",
		header: "Nama",
	},
	{
		accessorKey: "email",
		header: "Email",
	},
	{
		accessorKey: "passport",
		header: "Passport",
	},
];

