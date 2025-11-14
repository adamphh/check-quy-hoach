import React from 'react';

export default function LoginPage() {
  return (
    <div className="p-6">
      <h1>Login</h1>
      <form>
        <input name="email" placeholder="email" />
        <input name="password" placeholder="password" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
