import { useEffect, useState } from "react";

const Support = () => {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    fetch("/contactInfo.json")
      .then((res) => res.json())
      .then((data) => setInfo(data))
      .catch((err) => console.error("Failed to fetch contact info", err));
  }, []);

  if (!info) return <p>Loading support info...</p>;

  return (
    <div className="bg-base-300 py-auto rounded shadow-sm text-center space-y-2 h-full px-2 flex flex-col justify-center items-center">
      <h3 className="text-red-600 font-bold text-sm">{info.title}</h3>
      <p className="text-green-600 font-semibold text-sm">{info.subtitle}</p>
      <p className="text-3xl font-bold text-black">Call: {info.call}</p>
      <p>
        Email:{" "}
        <a href={`mailto:${info.email}`} className="text-blue-700 underline">
          {info.email}
        </a>
      </p>
    </div>
  );
};

export default Support;
