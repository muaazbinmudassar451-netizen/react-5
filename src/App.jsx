import { useEffect, useState } from "react";

export default function App() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // API call
    fetch("https://api.exchangerate-api.com/v4/latest/PKR")
      .then((res) => res.json())
      .then((data) => {
        setRates(data.rates);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []); // ⚠️ VERY IMPORTANT

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">
          💱 Forex Dashboard
        </h1>

        {loading ? (
          <p className="text-center text-gray-500 text-lg">
            Fetching live rates...
          </p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2">Currency</th>
                <th className="py-2">Rate (PKR)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-2">USD</td>
                <td>{rates?.USD}</td>
              </tr>
              <tr className="border-b">
                <td className="py-2">EUR</td>
                <td>{rates?.EUR}</td>
              </tr>
              <tr>
                <td className="py-2">GBP</td>
                <td>{rates?.GBP}</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}