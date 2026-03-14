export default function Navbar() {
	return (
		<div className="bg-white shadow">
			<div className="max-w-6xl mx-auto flex items-center justify-between p-4">
				<h1 className="text-xl font-bold">StuffIt</h1>

				<input
					type="text"
					placeholder="Search furniture..."
					className="border px-3 py-2 rounded w-96"
				/>

				<button className="bg-blue-600 text-white px-4 py-2 rounded">
					Sell Item
				</button>
			</div>
		</div>
	);
}
