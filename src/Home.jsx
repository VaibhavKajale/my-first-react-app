import { useState } from "react";

export default function Home() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [message, setMessage] = useState("");

	function handleSubmit(event) {
		event.preventDefault();
		setMessage("Login form submitted.");
	}

	const styles = {
		page: {
			minHeight: "100vh",
			display: "grid",
			placeItems: "center",
			padding: "24px",
			background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 55%, #e0e7ff 100%)",
			fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
		},
		card: {
			width: "100%",
			maxWidth: "420px",
			padding: "40px",
			borderRadius: "20px",
			backgroundColor: "#ffffff",
			boxShadow: "0 24px 70px rgba(30, 41, 59, 0.12)",
			boxSizing: "border-box",
		},
		label: { display: "block", marginBottom: "8px", color: "#334155", fontSize: "14px", fontWeight: 600 },
		input: {
			width: "100%",
			padding: "13px 14px",
			border: "1px solid #cbd5e1",
			borderRadius: "9px",
			boxSizing: "border-box",
			fontSize: "15px",
			outlineColor: "#4f46e5",
		},
	};
	
	return (
		<main style={styles.page}>
			<section style={styles.card} aria-labelledby="login-title">
				<div style={{ marginBottom: "30px", textAlign: "center" }}>
					<div
						aria-hidden="true"
						style={{
							display: "grid",
							placeItems: "center",
							width: "52px",
							height: "52px",
							margin: "0 auto 18px",
							borderRadius: "15px",
							backgroundColor: "#eef2ff",
							color: "#4f46e5",
							fontSize: "24px",
						}}
					>
						✦
					</div>
					<h1 id="login-title" style={{ margin: "0 0 8px", color: "#0f172a", fontSize: "28px" }}>
						Welcome back
					</h1>
					<p style={{ margin: 0, color: "#64748b", fontSize: "15px" }}>Sign in to your account to continue</p>
				</div>

				<form onSubmit={handleSubmit}>
					<div style={{ marginBottom: "20px" }}>
						<label htmlFor="email" style={styles.label}>Email address</label>
						<input
							id="email"
							name="email"
							type="email"
							autoComplete="email"
							placeholder="you@example.com"
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							required
							style={styles.input}
						/>
					</div>

					<div style={{ marginBottom: "14px" }}>
						<label htmlFor="password" style={styles.label}>Password</label>
						<input
							id="password"
							name="password"
							type="password"
							autoComplete="current-password"
							placeholder="Enter your password"
							value={password}
							onChange={(event) => setPassword(event.target.value)}
							required
							style={styles.input}
						/>
					</div>

					<div style={{ marginBottom: "24px", textAlign: "right" }}>
						<a href="#forgot-password" style={{ color: "#4f46e5", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>
							Forgot password?
						</a>
					</div>

					<button
						type="submit"
						style={{
							width: "100%",
							padding: "14px",
							border: 0,
							borderRadius: "9px",
							backgroundColor: "#4f46e5",
							color: "#ffffff",
							fontSize: "15px",
							fontWeight: 700,
							cursor: "pointer",
						}}
					>
						Sign in
					</button>
					{message && <p role="status" style={{ margin: "16px 0 0", color: "#15803d", textAlign: "center", fontSize: "14px" }}>{message}</p>}
				</form>

				<p style={{ margin: "26px 0 0", color: "#64748b", textAlign: "center", fontSize: "14px" }}>
					Don&apos;t have an account?{" "}
					<a href="#sign-up" style={{ color: "#4f46e5", fontWeight: 700, textDecoration: "none" }}>Create account</a>
				</p>
			</section>
		</main>
	);
}
