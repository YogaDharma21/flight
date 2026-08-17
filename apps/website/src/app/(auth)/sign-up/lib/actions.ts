"use server";

import type { ActionResult } from "@/app/dashboard/(auth)/signin/form/actions";
import { userSchema } from "./validation";

import { hashSync } from "@node-rs/bcrypt";
import { redirect } from "next/navigation";
import prisma from "../../../../../lib/prisma";

export async function signUpUser(
	prevState: unknown,
	formData: FormData
): Promise<ActionResult> {
	const validate = userSchema.safeParse({
		name: formData.get("name"),
		email: formData.get("email"),
		password: formData.get("password"),
		passport: formData.get("passport"),
	});

	if (!validate.success) {
		const errorDesc = validate.error.issues.map((issue) => issue.message);

		return {
			errorTitle: "Error Validation",
			errorDesc,
		};
	}

	const existingUser = await prisma.user.findFirst({
		where: {
			email: validate.data.email,
		},
	});

	if (existingUser) {
		return {
			errorTitle: "Error",
			errorDesc: ["Email sudah terdaftar"],
		};
	}

	const hashingPassword = hashSync(validate.data.password);

	try {
		await prisma.user.create({
			data: {
				email: validate.data.email,
				name: validate.data.name,
				password: hashingPassword,
				passport: validate.data.passport,
				role: "CUSTOMER",
			},
		});
	} catch (error) {
		console.log(error);
		return {
			errorTitle: "Error",
			errorDesc: ["Gagal mendaftarkan akun, silahkan coba lagi"],
		};
	}

	return redirect("/sign-in");
}
