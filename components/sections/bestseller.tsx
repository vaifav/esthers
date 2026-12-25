"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { bestsellers, type Product, type ProductColor } from "@/lib/products";
import BestsellerProductCard from "@/components/ui/bestseller-product-card";
import BestsellerQuickView from "@/components/ui/bestseller-quick-view";
import { SectionHeader } from "@/components/layout/section-header";

export default function Bestsellers() {
	const [activeProduct, setActiveProduct] = useState<{
		product: Product;
		color: ProductColor;
	} | null>(null);

	return (
		<>
			<section
				aria-labelledby="bestsellers-heading"
				className="bg-canvas px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24 xl:px-20">
				<div className="mx-auto max-w-360">
					{/* Section heading */}
					<div className="mb-9 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
						<SectionHeader
							variant="section"
							headingId="bestsellers-heading"
							eyebrow="The Esther Edit"
							title={
								<>
									Our most-loved <span className="text-accent"> styles.</span>
								</>
							}
							description="The pieces you love, the styles worth coming back for. Find your next everyday favourite."
						/>

						<Link
							href="/collections/bestsellers"
							className="group inline-flex min-h-12 w-fit items-center justify-center gap-3 rounded-full border border-ink/20 px-6 text-xs font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-white">
							View all bestsellers
							<ArrowRight
								size={15}
								className="transition-transform group-hover:translate-x-1"
							/>
						</Link>
					</div>

					{/* Product grid */}
					{bestsellers.length > 0 ? (
						<div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-7">
							{bestsellers.map((product) => (
								<BestsellerProductCard
									key={product.id}
									product={product}
									onQuickView={(selectedProduct, selectedColor) =>
										setActiveProduct({
											product: selectedProduct,
											color: selectedColor,
										})
									}
								/>
							))}
						</div>
					) : (
						<div className="flex min-h-64 flex-col items-center justify-center rounded-2xl bg-panel px-6 text-center">
							<p className="text-lg font-semibold text-ink">
								Something lovely is coming.
							</p>

							<p className="mt-2 text-sm text-muted">
								Our bestselling styles will be here soon.
							</p>

							<Link
								href="/shop"
								className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent underline underline-offset-4">
								Explore the collection
							</Link>
						</div>
					)}

					{/* Bottom CTA */}
					<div className="mt-12 flex justify-center sm:mt-16">
						<Link
							href="/shop"
							className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-accent px-9 text-sm font-semibold text-white transition-colors hover:bg-ink hover:*:text-white">
							<span>Explore all styles</span>
							<ArrowRight size={17} />
						</Link>
					</div>
				</div>
			</section>

			{/* Quick view */}
			{activeProduct && (
				<BestsellerQuickView
					key={activeProduct.product.id}
					product={activeProduct.product}
					initialColor={activeProduct.color}
					onClose={() => setActiveProduct(null)}
				/>
			)}
		</>
	);
}
