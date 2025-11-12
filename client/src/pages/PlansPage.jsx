import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import useAuthStore from "../store/useAuthStore";

const PlansPage = () => {
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { userInfo } = useAuthStore();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const { data } = await API.get("/plans");
        setPlans(data);
      } catch (err) {
        setError("Could not fetch plans");
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    if (!userInfo) {
      navigate("/login");
      return;
    }
    try {
      await API.post(`/subscribe/${planId}`);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Choose Your Plan</h1>
      {error && <p className="text-red-500 text-center">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-gray-800 rounded-lg shadow-md p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
            <p className="text-4xl font-bold mb-4">${plan.price}</p>
            <ul className="mb-8 space-y-2">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <svg
                    className="w-6 h-6 text-green-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleSubscribe(plan._id)}
              className="mt-auto w-full py-2 px-4 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlansPage;
