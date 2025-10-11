import React from "react";
import Signin from "./components/Signin";
import Signup from "./components/signup";

const App = () => {
	const handleSignIn = ({ email, password }) => {
		console.log("Email:", email);
		console.log("Пароль:", password);
	};

	const handleSignUp = (props) => {
		console.log(props);
	};

	//return <Signin onSubmit={handleSignIn} />;
	return <Signup onSubmit={handleSignUp} />;
};

export default App;
