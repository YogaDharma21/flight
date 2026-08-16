import type { Metadata } from "next";
import React from "react";
import "../../globals.css";

export const metadata: Metadata = {
	title: "Dashboard | Sign In",
};

export default function AuthLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className="min-h-screen bg-background text-foreground">
			{children}
		</div>
	);
}

