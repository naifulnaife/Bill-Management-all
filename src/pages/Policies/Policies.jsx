import { useEffect, useState } from "react";

const Policies = () => {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    fetch("/policies.json")
      .then((res) => res.json())
      .then((data) => setPolicies(data))
      .catch((error) => console.error("Error fetching policies:", error));
  }, []);

  return (
    <div className="bg-base-300 p-2 lg:px-4 rounded shadow-lg h-full flex flex-col justify-center items-center">
      <h2 className="text-xl font-bold mb-1 border-b pb-2 text-blue-800">
        Policies
      </h2>
      <ul className="list-disc list-inside space-y-1 text-gray-700">
        {policies.map((policy) => (
          <li key={policy.id}>
            {/* <span className="font-semibold text-blue-600">{policy.policyNumber}:</span>{" "} */}
            {policy.description}
          </li>
        ))}
      </ul>
    </div>
  

  );
};

export default Policies;
