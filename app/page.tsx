import Bestsellers from "@/components/sections/bestseller";
import Hero from "@/components/sections/hero";
import HomeGallery from "@/components/sections/home-gallery";

const Home = () => {
	return (
		<>
			<Hero />
			<HomeGallery />
			<Bestsellers />
		</>
	);
};

export default Home;
