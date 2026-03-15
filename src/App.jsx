import Home from "./pages/Home";
import { useState } from "react";
import Login from "./components/Login";

function App() {
	const [user, setUser] = useState(null);
	if (!user) {
		return (
			<div className="flex justify-center items-center h-screen">
				<Login setUser={setUser} />
			</div>
		);
	}
	return <Home user={user} />;
}

export default App;
