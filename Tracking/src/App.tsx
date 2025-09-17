import React, { useEffect, useState } from "react";
import Tracking from "./Modules/Tracking/Index";
import Sidebar from "./Modules/Sidebar/Index";
import axios from "axios";

const App: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://192.168.1.42:4000/track/tracker-data");
        setData(res.data.data);
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p className="text-center h-screen flex items-center justify-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  console.log("fetch data -->", data);

  return (
    <div className="py-6 px-3">
      <div className="flex gap-2">
        <Sidebar data={data} />
        <Tracking data={data}  />
      </div>
    </div>
  );
};

export default App;


