import React from "react";
import Signin from "./components/Signin";

const App = () => {
	const handleSignIn = ({ email, password }) => {
		console.log("Email:", email);
		console.log("Пароль:", password);
	};

	return <Signin onSubmit={handleSignIn} />;
	};

export default App;
