import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

import UploadItem from "../components/UploadItem";
import ItemCard from "../components/ItemCard";

export default function Home({ user }) {
	const [items, setItems] = useState([]);

	useEffect(() => {
		const unsub = onSnapshot(collection(db, "items"), (snapshot) => {
			const data = snapshot.docs.map((doc) => ({
				id: doc.id,
				...doc.data(),
			}));

			setItems(data);
		});

		return () => unsub();
	}, []);

	return (
		<div className="max-w-6xl mx-auto p-6">
			<UploadItem user={user} />

			<div className="grid md:grid-cols-3 gap-6">
				{items.map((item) => (
					<ItemCard key={item.id} item={item} />
				))}
			</div>
		</div>
	);
}
