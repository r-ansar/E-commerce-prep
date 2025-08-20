import { useState, useRef } from "react";

export default function LoginForm() {
  // controlled email (we want live validation + disabled button)
  const [email, setEmail] = useState("");
  const emailValid = email.includes("@");

  // uncontrolled password (we only need it on submit)
  const passwordRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const password = passwordRef.current.value;
    alert(JSON.stringify({ email, password }, null, 2));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email (controlled):
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="you@example.com"
        />
      </label>

      {!emailValid && email.length > 0 && (
        <div style={{ fontSize: 12 }}>Please include an “@” in the email.</div>
      )}

      <label>
        Password (uncontrolled):
        <input ref={passwordRef} type="password" placeholder="••••••" />
      </label>

      <button disabled={!emailValid}>Login</button>
    </form>
  );
}
