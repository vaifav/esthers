"use client";

import { formatPrice } from "@/helper/helper";
import { type Product, type ProductColor } from "@/lib/products";
import { X, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useQuickView } from "@/hooks/useQuickView";

interface LocalProps {
	product: Product;
	initialColor: ProductColor;
	onClose: () => void;
}

const BestsellerQuickView = ({ product, initialColor, onClose }: LocalProps) => {
	const {
		color,
		discount,
		dialogId,
		closeRef,
		colorIndex,
		selectedSize,
		setColorIndex,
		setSelectedSize,
	} = useQuickView(product, initialColor, onClose);

	return (
		<div
			className="fixed inset-0 z-100 flex items-end justify-center bg-ink/55 backdrop-blur-[2px] sm:items-center sm:p-5"
			onMouseDown={(event) => {
				if (event.target === event.currentTarget) {
					onClose();
				}
			}}>
			<div
				id={dialogId}
				role="dialog"
				aria-modal="true"
				aria-labelledby={`${dialogId}-title`}
				className="relative grid max-h-[92dvh] w-full grid-cols-1 overflow-y-auto rounded-t-2xl bg-canvas sm:max-w-3xl sm:grid-cols-2 sm:rounded-2xl">
				{/* Close */}
				<button
					ref={closeRef}
					type="button"
					onClick={onClose}
					aria-label="Close product preview"
					className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-canvas/95 text-ink shadow-sm hover:bg-white">
					<X size={19} />
				</button>

				{/* Image */}
				<div className="relative aspect-4/3 bg-panel sm:aspect-auto sm:min-h-130">
					<Image
						key={color.image}
						src={color.image}
						alt={`${product.name} in ${color.name}`}
						fill
						sizes="(max-width: 639px) 100vw, 50vw"
						className="object-cover"
					/>
				</div>

				{/* Details */}
				<div className="flex flex-col justify-center p-6 sm:p-9">
					<p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
						{product.category}
					</p>

					<h3
						id={`${dialogId}-title`}
						className="pr-8 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
						{product.name}
					</h3>

					<div className="mt-4 flex flex-wrap items-center gap-3">
						<span className="text-base font-semibold">
							{formatPrice(product.price)}
						</span>

						{product.compareAtPrice && (
							<>
								<span className="text-sm text-muted line-through">
									{formatPrice(product.compareAtPrice)}
								</span>

								{discount !== null && (
									<span className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-semibold text-accent">
										Save {discount}%
									</span>
								)}
							</>
						)}
					</div>

					<p className="mt-5 text-sm leading-7 text-muted">{product.description}</p>

					{/* Color */}
					<div className="mt-7">
						<p className="mb-3 text-xs font-semibold uppercase tracking-wider">
							Color: <span className="text-muted">{color.name}</span>
						</p>

						<div className="flex flex-wrap gap-3">
							{product.colors.map((item, index) => (
								<button
									key={item.name}
									type="button"
									onClick={() => {
										setColorIndex(index);
										setSelectedSize("");
									}}
									aria-label={`Select ${item.name}`}
									aria-pressed={colorIndex === index}
									className={`grid size-9 place-items-center rounded-full border ${
										colorIndex === index
											? "border-ink"
											: "border-transparent hover:border-ink/30"
									}`}>
									<span
										className="size-6 rounded-full border border-ink/10"
										style={{ backgroundColor: item.hex }}
									/>
								</button>
							))}
						</div>
					</div>

					{/* Sizes */}
					<div className="mt-7">
						<div className="mb-3 flex items-center justify-between">
							<p className="text-xs font-semibold uppercase tracking-wider">
								Available sizes
							</p>

							<Link
								href="/size-guide"
								className="text-[11px] text-muted underline underline-offset-4 hover:text-accent">
								Size guide
							</Link>
						</div>

						<div className="grid grid-cols-5 gap-2">
							{color.sizes.map((size) => (
								<button
									key={size.name}
									type="button"
									disabled={!size.available}
									onClick={() => setSelectedSize(size.name)}
									aria-pressed={selectedSize === size.name}
									className={`min-h-11 rounded-lg border text-xs font-medium transition-colors ${
										selectedSize === size.name
											? "border-ink bg-ink text-white"
											: "border-border hover:border-ink"
									} disabled:cursor-not-allowed disabled:opacity-30 disabled:line-through`}>
									{size.name}
								</button>
							))}
						</div>

						{selectedSize && (
							<p className="mt-3 flex items-center gap-2 text-xs text-muted">
								<Check size={14} className="text-accent" />
								{selectedSize} selected
							</p>
						)}
					</div>

					{/* Product page CTA */}
					<Link
						href={`/products/${product.slug}`}
						className="mt-8 flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-6 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-ink">
						View product details
						<ArrowRight size={16} />
					</Link>

					<p className="mt-4 text-center text-[10px] leading-5 text-muted">
						Explore product details, available variants and fit information.
					</p>
				</div>
			</div>
		</div>
	);
};

export default BestsellerQuickView;
