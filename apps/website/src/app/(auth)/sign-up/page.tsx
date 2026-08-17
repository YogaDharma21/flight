import React from "react";
import FormSignUp from "./components/form-signup";
import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
	const { session, user } = await getUser();

	if (session && user) {
		if (user.role === "ADMIN") {
			redirect("/dashboard");
		}
		redirect("/");
	}

	return (
		<div className="form-section container max-w-[1130px] w-full mx-auto flex flex-col gap-[30px] mt-[53px]">
			<div className="title flex flex-col gap-1">
				<h1 className="font-bold text-[32px] leading-[48px]">
					Sign Up
				</h1>
				<p className="font-medium text-lg leading-[27px]">
					Enjoy new experience of flight
				</p>
			</div>
			<FormSignUp />
		</div>
	);
}
