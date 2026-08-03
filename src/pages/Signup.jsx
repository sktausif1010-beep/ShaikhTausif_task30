import "../styles/Form.css";

function Signup() {
  return (
    <div className="form-container">
      <div className="form-card">

        <h2>Sign Up</h2>
        <form>
          <div className="input-box">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
            />
          </div>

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
            Sign Up
          </button>

        </form>
      </div>
    </div>
  );
}

export default Signup;