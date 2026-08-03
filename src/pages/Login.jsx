import "../styles/Form.css";

function Login() {
  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Login</h2>
        <form>
          <div className="input-box">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>
          <div className="input-box">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button className="submit-btn">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;