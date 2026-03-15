import { useState } from "react";
import { db, storage } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function UploadItem() {
	const [title, setTite] = useState("");
	const [price, setPrice] = useState("");
	const [age, setAge] = useState("");
	const [image, setImage] = useState(null);

	const uploadItem = async (e) => {
		e.preventDefault();

		const imageRef = ref(storage, "items/" + image.name);

		await uploadBytes(imageRef, image);

		const url = await getDownloadURL(imageRef);

		await addDoc(collection(db, "items"), {
			title,
			price,
			age,
			image: url,
			seller: user.email,
			createdAt: Date.now(),
		});

		setTitle("");
		setPrice("");
		setAge("");
	};

	return (
		<form onSubmit={uploadItem} className="bg-white p-4 shadow mb-6">
			<input
				placeholder="Item Name"
				className="border p-2 w-full mb-2"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
			/>

			<input
				placeholder="Price"
				className="border p-2 w-full mb-2"
				value={price}
				onChange={(e) => setPrice(e.target.value)}
			/>

			<input
				placeholder="Age"
				className="border p-2 w-full mb-2"
				value={age}
				onChange={(e) => setAge(e.target.value)}
			/>

			<input type="file" onChange={(e) => setImage(e.target.files[0])} />

			<button className="bg-blue-600 text-white px-4 py-2 mt-3">Upload</button>
		</form>
	);
}
