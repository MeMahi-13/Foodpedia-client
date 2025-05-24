import { sendPasswordResetEmail } from "firebase/auth";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import useTitle from "../Components/useTitle";
import { auth } from "../Firebase/firebase.config";


const ForgetPassword = () => {
        useTitle("Foodpedia | ForgetPassword");
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const emailFromQuery = params.get("email");
    if (emailFromQuery) {
      setEmail(emailFromQuery);
    }
  }, [location]);

  const handleResetPassword = async () => {
    if (!email) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      setIsSuccess(true);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message);
      setIsSuccess(false);
    }
  };

  return (
    <div className="flex justify-center min-h-screen items-center bg-green-50 dark:bg-base-200 transition-colors duration-300">
      <div className="card bg-white dark:text-white text-black dark:bg-base-100 w-full max-w-sm shadow-2xl p-6 rounded-lg">
        <h2 className="font-semibold text-2xl text-center mb-4">Forgot Password?</h2>
        <form
          className="card-body p-0"
          onSubmit={(e) => {
            e.preventDefault();
            handleResetPassword();
          }}
        >
          <fieldset className="form-control">
            <label className="label">
              <span className="label-text dark:text-white">Email</span>
            </label>
            <input
              name="email"
              type="email"
              className="input bg-blue-50 text-black border-2 border-black input-bordered"
              placeholder="Your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {errorMessage && (
              <p className="text-red-500 text-sm mt-2">{errorMessage}</p>
            )}
            {isSuccess && (
              <p className="text-green-500 text-sm mt-2">
                Reset email sent! Check your inbox.
              </p>
            )}

            <button type="submit" className="btn btn-neutral mt-6">
              Send Reset Email
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
