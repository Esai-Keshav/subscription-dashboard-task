import { useState, useEffect } from "react";
import API from "../api";

const AdminSubscriptionsPage = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const { data } = await API.get("/admin/subscriptions");
        setSubscriptions(data);
      } catch (err) {
        setError("Could not fetch subscriptions");
      }
    };
    fetchSubscriptions();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">All Subscriptions</h1>
      {error && <p className="text-red-500 text-center">{error}</p>}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-800">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">User</th>
              <th className="py-2 px-4 border-b">Plan</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Start Date</th>
              <th className="py-2 px-4 border-b">End Date</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((sub) => (
              <tr key={sub._id}>
                <td className="py-2 px-4 border-b">
                  {sub.user.name} ({sub.user.email})
                </td>
                <td className="py-2 px-4 border-b">{sub.plan.name}</td>
                <td className="py-2 px-4 border-b capitalize">{sub.status}</td>
                <td className="py-2 px-4 border-b">
                  {new Date(sub.startDate).toLocaleDateString()}
                </td>
                <td className="py-2 px-4 border-b">
                  {new Date(sub.endDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminSubscriptionsPage;
