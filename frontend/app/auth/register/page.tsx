import React from 'react';

export default function RegisterPage() {
  return (
    <div className="p-6">
      <h1>Register</h1>
      <form>
        <input name="email" placeholder="email" />
        <input name="password" placeholder="password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
