import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "../../app/AuthContext";

function LoginPage({ accountType = "STAFF" }) {
  const navigate = useNavigate();
  const { login, loading, isAuthenticated, user } = useAuth();
  const isStaff = accountType === "STAFF";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) return <div className="auth-loading">Loading...</div>;
  if (isAuthenticated) return <Navigate to={user.account_type === "STAFF" ? "/app/dashboard" : "/vendor/dashboard"} replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) return setError("Please enter your email and password.");
    try {
      setSubmitting(true);
      const loggedInUser = await login(accountType, { email: email.trim(), password });
      navigate(loggedInUser.account_type === "STAFF" ? "/app/dashboard" : "/vendor/dashboard", { replace: true });
    } catch (loginError) {
      setError(loginError.message || "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand"><div className="auth-brand-icon">VP</div><div><strong>Vendor Portal</strong><span>Business Workspace</span></div></div>
        <div className="auth-heading">
          <div className="auth-icon">{isStaff ? <ShieldCheck size={25} /> : <LockKeyhole size={25} />}</div>
          <p className="auth-eyebrow">{isStaff ? "BUYER WORKSPACE" : "VENDOR WORKSPACE"}</p>
          <h1>{isStaff ? "Staff Sign In" : "Vendor Sign In"}</h1>
          <p>Enter your credentials to access your workspace.</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field"><label htmlFor="loginEmail">Email Address</label><div className="auth-input-wrap"><Mail size={18} /><input id="loginEmail" type="email" name="email" autoComplete="username" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></div></div>
          <div className="auth-field"><label htmlFor="loginPassword">Password</label><div className="auth-input-wrap"><LockKeyhole size={18} /><input id="loginPassword" type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} required /><button type="button" className="password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button type="submit" className="auth-submit" disabled={submitting}>{submitting ? "Signing in..." : "Sign In"}{!submitting && <ArrowRight size={18} />}</button>
        </form>
        <div className="auth-switch">{isStaff ? <>Are you a vendor? <Link to="/login/vendor">Vendor Login</Link></> : <>Internal team member? <Link to="/login/staff">Staff Login</Link></>}</div>
        <div className="auth-footer">Secure access to Vendor Portal</div>
      </section>
    </main>
  );
}

export default LoginPage;
