import { useState } from "react";
import { db, storage } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function UploadItem() {
	const [title, setTite] = useState("");
	const [price, setPrice] = useState("");
	const [age, setAge] = useState("");
	const [image, setImage] = useState(null);

	return (
		<form
			onSubmit={handleUpload}
			className="bg-white p-6 rounded-lg shadow mb-6">
			<h2 className="text-xl font-bold mb-4">Sell Furniture</h2>

			<input
				type="text"
				placeholder="Item name"
				className="border p-2 w-full mb-3"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
			/>

			<input
				type="number"
				placeholder="Price"
				className="border p-2 w-full mb-3"
				value={price}
				onChange={(e) => setPrice(e.target.value)}
			/>

			<input
				type="text"
				placeholder="Item age"
				className="border p-2 w-full mb-3"
				value={age}
				onChange={(e) => setAge(e.target.value)}
			/>

			<input
				type="file"
				className="mb-4"
				onChange={(e) => setImage(e.target.files[0])}
			/>

			<button className="bg-blue-600 text-white px-4 py-2 rounded">
				Upload Item
			</button>
		</form>
	);
}
