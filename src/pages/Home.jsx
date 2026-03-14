import { Navbar } from "../components/Navbar";
import { ItemCard } from "../components/ItemCard";
import { UploadItem } from "../components/UploadItem";

export default function Home() {
	const items = [
		{
			id: 1,
			title: "Study Table",
			price: 1500,
			age: "2 years",
			image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344",
		},
		{
			id: 2,
			title: "Wooden Chair",
			price: 800,
			age: "1 year",
			image: "https://images.unsplash.com/photo-1503602642458-232111445657",
		},
		{
			id: 3,
			title: "Cupboard",
			price: 3000,
			age: "3 years",
			image: "https://images.unsplash.com/photo-1616628182507-3e1a3c6d5327",
		},
	];

	return (
		<div className="bg-gray-100 min-h-screen">
			<Navbar />

			<div className="max-w-6xl mx-auto p-6">
				<h2 className="text-2xl font-bold mb-4">Latest Furniture</h2>

				<div className="grid md:grid-cols-3 gap-6">
					{items.map((item) => (
						<ItemCard key={item.id} item={item} />
					))}
				</div>
			</div>
		</div>
	);
}
