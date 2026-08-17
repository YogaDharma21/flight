import type { NextRequest } from "next/server";
import prisma from "../../../../lib/prisma";
import type { Prisma, TypeSeat } from "@prisma/client";

export async function POST(request: NextRequest) {
	const body = await request.json();

	let departureDate: Date | null = null;

	if (body.date) {
		departureDate = new Date(body.date);
		departureDate.setHours(1);
	}

	try {
		const where: Prisma.FlightWhereInput = {};

		if (body.departure) {
			where.departureCity = body.departure;
		}

		if (body.arrival) {
			where.destinationCity = body.arrival;
		}

		if (body.seat) {
			where.seats = {
				some: {
					type: body.seat as TypeSeat,
					isBooked: false,
				},
			};
		}

		if (departureDate) {
			where.departureDate = {
				gte: departureDate,
			};
		}

		if (Array.isArray(body.planeIds) && body.planeIds.length > 0) {
			where.planeId = {
				in: body.planeIds,
			};
		}

		const data = await prisma.flight.findMany({
			where,
			include: {
				plane: true,
			},
		});

		return Response.json({ data });
	} catch (error) {
		return Response.json(
			{
				error: true,
				error_message: "Failed to get data",
			},
			{ status: 500 }
		);
	}
}

