import { auth, googleProvider } from "../firebase";
import { signInWithPopup } from "firebase/auth";

export default function Login({ setUser }) {
	const login = async () => {
		const result = await signInWithPopup(auth, googleProvider);

		setUser(result.user);
	};

	return (
		<button onClick={login} className="bg-red-500 text-white px-4 py-2 rounded">
			Login with Google
		</button>
	);
}
