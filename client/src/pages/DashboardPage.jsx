import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import useAuthStore from "../store/useAuthStore";

const DashboardPage = () => {
  const [subscription, setSubscription] = useState(null);
  const [error, setError] = useState("");
  const { userInfo } = useAuthStore();

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const { data } = await API.get("/my-subscription");
        setSubscription(data);
      } catch (err) {
        setError("No active subscription found");
      }
    };
    if (userInfo) {
      fetchSubscription();
    }
  }, [userInfo]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      {error && (
        <div className="text-center">
          <p className="text-red-500">{error}</p>
          <Link
            to="/plans"
            className="mt-4 inline-block py-2 px-4 text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
          >
            Browse Plans
          </Link>
        </div>
      )}
      {subscription && (
        <div className="bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Your Subscription</h2>
          <div className="space-y-4">
            <div>
              <p className="font-medium">Plan:</p>
              <p>{subscription.plan.name}</p>
            </div>
            <div>
              <p className="font-medium">Status:</p>
              <p className="capitalize">{subscription.status}</p>
            </div>
            <div>
              <p className="font-medium">Start Date:</p>
              <p>{new Date(subscription.startDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="font-medium">End Date:</p>
              <p>{new Date(subscription.endDate).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
