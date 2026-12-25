import { getDiscount } from "@/helper/helper";
import { type Product, type ProductColor } from "@/lib/products";
import { useId, useRef, useState, useEffect } from "react";

export const useQuickView = (product: Product, initialColor: ProductColor, onClose: () => void) => {
	const dialogId = useId();
	const closeRef = useRef<HTMLButtonElement>(null);
	const previousFocus = useRef<HTMLElement | null>(null);

	const initialIndex = Math.max(
		0,
		product.colors.findIndex((color) => color.name === initialColor.name),
	);

	const [colorIndex, setColorIndex] = useState(initialIndex);
	const [selectedSize, setSelectedSize] = useState("");

	const color = product.colors[colorIndex];
	const discount = getDiscount(product.price, product.compareAtPrice);

	useEffect(() => {
		previousFocus.current =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;

		closeRef.current?.focus();

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onClose();
			}

			if (event.key === "Tab") {
				const dialog = document.getElementById(dialogId);

				const focusable = dialog?.querySelectorAll<HTMLElement>(
					"button:not(:disabled), a[href]",
				);

				if (!focusable?.length) return;

				const first = focusable[0];
				const last = focusable[focusable.length - 1];

				if (event.shiftKey && document.activeElement === first) {
					event.preventDefault();
					last.focus();
				} else if (!event.shiftKey && document.activeElement === last) {
					event.preventDefault();
					first.focus();
				}
			}
		}

		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = previousOverflow;
			previousFocus.current?.focus();
		};
	}, [dialogId, onClose]);

	return {
		color,
		discount,
		dialogId,
		closeRef,
		colorIndex,
		selectedSize,
		setColorIndex,
		setSelectedSize,
	};
};
