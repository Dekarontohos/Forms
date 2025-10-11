import React, { useState } from "react";
import Input from "./input";

function Signin({ onSubmit }) {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleSubmit = (event) => {
		event.preventDefault();
		if (typeof onSubmit === "function") {
			onSubmit({ email, password });
		}
	};

	const containerStyle = {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		height: "98vh",
	};

	return (
		<div style={containerStyle}>
			<form onSubmit={handleSubmit}>
				<div>
					<Input
						id="signin-email"
						type="email"
						value={email}
						label="Email:"
						placeholder="Введите email"
						size="lg"
						withAsterisk={true}
						onChange={(e) => setEmail(e.target.value)}
						required
						autoComplete="email"
						style={{ margin: "5px 0 5px 0" }}
					/>
				</div>
				<div>
					<Input
						id="signin-password"
						type="password"
						value={password}
						label="Пароль:"
						placeholder="Введите пароль"
						size="lg"
						withAsterisk={true}
						onChange={(e) => setPassword(e.target.value)}
						required
						autoComplete="current-password"
						style={{ margin: "5px 0 5px 0" }}
						minLength={8}
					/>
				</div>
				<div
					style={{
						display: "flex",
						justifyContent: "center",
					}}
				>
					<button
						type="submit"
						style={{
							textAlign: "center",
							justifyContent: "center",
						}}
					>
						Войти
					</button>
				</div>
			</form>
		</div>
	);
}

export default Signin;
