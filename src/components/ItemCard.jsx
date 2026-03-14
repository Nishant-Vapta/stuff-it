export default function ItemCard({ item }) {
	return (
		<div className="bg-white shadow rounded-lg p-4">
			<img src={item.image} alt="" className="rounded-lg h-32 w-[200px]" />

			<h2 className="text-lg font-bold mt-2">{item.title}</h2>

			<p className="text-gray-600">Age: {item.age}</p>

			<p className="text-green-600 font-semibold">₹ {item.price}</p>

			<button className="mt-2 bg-black text-white px-3 py-1 rounded">
				Bid
			</button>
		</div>
	);
}
