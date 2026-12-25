import Image from "next/image";
import Link from "next/link";

import { type Product, type ProductColor } from "@/lib/products";
import { formatPrice, getDiscount } from "@/helper/helper";
import { useState } from "react";

interface LocalProps {
	product: Product;
	onQuickView: (product: Product, color: ProductColor) => void;
}

const BestsellerProductCard = ({ product, onQuickView }: LocalProps) => {
	const [selectedColor, setSelectedColor] = useState(0);

	const color = product.colors[selectedColor];
	const discount = getDiscount(product.price, product.compareAtPrice);

	return (
		<article className="group min-w-0">
			{/* Product image */}
			<div className="relative isolate aspect-4/5 overflow-hidden rounded-xl bg-panel">
				<Link
					href={`/products/${product.slug}`}
					aria-label={`View ${product.name}`}
					className="absolute inset-0"
					tabIndex={-1}>
					<Image
						key={color.image}
						src={color.image}
						alt={`${product.name} in ${color.name}`}
						fill
						sizes="(max-width: 639px) 48vw, (max-width: 1023px) 30vw, 23vw"
						className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
					/>

					{color.hoverImage && (
						<Image
							src={color.hoverImage}
							alt=""
							fill
							sizes="(max-width: 639px) 48vw, 23vw"
							className="pointer-events-none object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
						/>
					)}
				</Link>

				{/* Product badge */}
				{product.badge && (
					<span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-canvas px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink sm:left-3 sm:top-3">
						{product.badge}
					</span>
				)}

				{/* Discount */}
				{discount !== null && (
					<span className="absolute bottom-3 left-3 z-10 rounded-full bg-accent px-3 py-1.5 text-[9px] font-semibold text-white">
						{discount}% OFF
					</span>
				)}

				{/* Quick view */}
				<button
					type="button"
					onClick={() => onQuickView(product, color)}
					className="hidden absolute bottom-3 right-3 z-20 sm:flex min-h-10 items-center justify-center rounded-full bg-canvas/95 px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm transition-colors hover:bg-accent hover:text-white sm:left-3 sm:right-3 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100">
					Quick view
				</button>
			</div>

			{/* Product details */}
			<div className="pt-4">
				<p className="mb-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
					{product.category}
				</p>

				<Link
					href={`/products/${product.slug}`}
					className="block text-sm font-semibold leading-snug text-ink transition-colors hover:text-accent sm:text-base">
					{product.name}
				</Link>

				<div className="mt-2 flex flex-wrap items-center gap-2">
					<span className="text-sm font-semibold text-ink">
						{formatPrice(product.price)}
					</span>

					{product.compareAtPrice && (
						<span className="text-xs text-muted line-through">
							{formatPrice(product.compareAtPrice)}
						</span>
					)}
				</div>

				{/* Color selection */}
				<div className="mt-3 flex flex-wrap items-center gap-2">
					{product.colors.map((item, index) => (
						<button
							key={item.name}
							type="button"
							onClick={() => setSelectedColor(index)}
							aria-label={`Select ${item.name} color`}
							aria-pressed={selectedColor === index}
							className={`grid size-6 shrink-0 place-items-center rounded-full border transition-colors ${
								selectedColor === index
									? "border-ink"
									: "border-transparent hover:border-ink/30"
							}`}>
							<span
								className="size-4 rounded-full border border-ink/10"
								style={{ backgroundColor: item.hex }}
							/>
						</button>
					))}

					<span className="ml-1 text-[10px] text-muted">
						{color.name} · {product.colors.length} colors
					</span>
				</div>
			</div>
		</article>
	);
};

export default BestsellerProductCard;
