import React from 'react';

function Register() {
  return (
    <div>
      <h2>Register</h2>

      <form>
        <input type="text" placeholder="Name" required />
        <br /><br />

        <input type="email" placeholder="Email" required />
        <br /><br />

        <input type="password" placeholder="Password" required />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;