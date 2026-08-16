import type { User } from "lucia";
import useCheckoutData from "./useCheckoutData";
import { useMemo, useState } from "react";
import { SEAT_VALUES, type SeatValuesType } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";

type Props = {
	user: User | null;
};

const useTransaction = ({ user }: Props) => {
	const { data } = useCheckoutData();

	const [isLoading, setIsLoading] = useState<boolean>(false);

	const router = useRouter();

	const selectedSeat = useMemo(() => {
		return SEAT_VALUES[(data?.seat as SeatValuesType) ?? "ECONOMY"];
	}, [data?.seat]);

	const transactionMutate = useMutation({
		mutationFn: (data: any) =>
			axios
				.post("/api/transactions/create", data)
				.then((res) => res.data),
	});

	const payTransaction = async () => {
		if (!data || !user || !data.flightDetail || !data.seatDetail) {
			return null;
		}

		const totalPrice =
			(data.flightDetail.price ?? 0) + selectedSeat.additionalPrice;

		const bodyData = {
			bookingDate: new Date(),
			customerId: user.id,
			flightId: data.flightDetail.id,
			price: totalPrice,
			seatId: data.seatDetail.id,
			departureCityCode: data.flightDetail.departureCityCode,
			destinationCityCode: data.flightDetail.destinationCityCode,
		};

		try {
			setIsLoading(true);
			const transaction = await transactionMutate.mutateAsync(bodyData);

			if (!transaction?.midtrans?.token) {
				setIsLoading(false);
				alert("Gagal memproses pembayaran");
				return;
			}

			// handle midtrans
			if (typeof window !== "undefined" && window.snap) {
				window.snap.pay(transaction.midtrans.token, {
					onSuccess: (result: unknown) => {
						console.log(result);
						router.push("/success-checkout");
					},
					onPending: (result: unknown) => {
						console.log(result);
						router.push("/success-checkout");
					},
					onError: (result: unknown) => {
						console.log(result);
						alert("Transaksi gagal silahkan coba lagi");
					},
					onClose: (result: unknown) => {
						console.log(result);
						alert("Transaksi belum diselesaikan");
					},
				});
			} else {
				router.push("/success-checkout");
			}

			setIsLoading(false);
		} catch (error) {
			setIsLoading(false);
			console.log(error);
		}
	};

	return {
		payTransaction,
		isLoading,
	};
};

export default useTransaction;
