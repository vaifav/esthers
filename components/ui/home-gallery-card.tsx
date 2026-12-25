import { getGalleryLayoutClass } from "@/helper/helper";
import { HomeGalleryCardProps } from "@/types/home/types";
import { ArrowUpRight } from "lucide-react";
import Image from 'next/image'

const HomeGalleryCard = ({ item, index, onOpen }: HomeGalleryCardProps) => {
    const layoutClass = getGalleryLayoutClass(item.layout);
  return (
		<button
			type="button"
			onClick={(event) => onOpen(index, event.currentTarget)}
			aria-label={`View image: ${item.title}`}
			className={`group relative block aspect-4/5 w-full overflow-hidden bg-panel text-left ${layoutClass} md:aspect-auto`}>
			<Image
				src={item.src}
				alt={item.alt}
				fill
				preload={index === 0}
				sizes={
					index === 0 ? "(max-width: 767px) 50vw, 58vw" : "(max-width: 767px) 50vw, 42vw"
				}
				className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
			/>

			{/* Image overlay */}
			<div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none" />

			{/* Image caption */}
			<div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5 lg:p-7">
				<div className="min-w-0">
					<p className="mb-2 text-[9px] font-semibold tracking-[0.18em] text-white/75 sm:text-[10px]">
						{item.category}
					</p>

					<h3 className="font-display text-lg leading-tight sm:text-xl lg:text-2xl">
						{item.title}
					</h3>
				</div>

				<span
					aria-hidden="true"
					className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/50 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink motion-reduce:transition-none">
					<ArrowUpRight size={17} />
				</span>
			</div>
		</button>
	);
}

export default HomeGalleryCard