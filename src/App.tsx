import { useState } from "react";

function App() {
  const [amount, setAmount] = useState<number | "">("");
  const [tip, setTip] = useState<number | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [alert, setAlert] = useState<string>("");

  const calculateTip = (percentage: number) => {
    if (!amount || amount <= 0) {
      setAlert("⚠️ Por favor, ingresa un monto válido.");
      return;
    }
    const tipValue = (Number(amount) * percentage) / 100;
    const totalValue = Number(amount) + tipValue;
    setTip(tipValue);
    setTotal(totalValue);
    setAlert(`✅ Propina calculada con ${percentage}%`);
    setTimeout(() => setAlert(""), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 text-center mb-6">
          💰 Calculadora de Propinas
        </h1>

        {alert && (
          <div
            className={`mb-4 p-3 text-center rounded-lg ${
              alert.includes("⚠️")
                ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
                : "bg-green-100 text-green-700 border border-green-300"
            }`}
          >
            {alert}
          </div>
        )}

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          placeholder="Ingresa el total de la cuenta"
          className="w-full border border-gray-300 rounded-lg p-2 text-center mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="flex justify-center gap-4 mb-4">
          {[10, 15, 20].map((p) => (
            <button
              key={p}
              onClick={() => calculateTip(p)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow transition"
            >
              {p}%
            </button>
          ))}
        </div>

        {tip !== null && total !== null && (
          <div className="mt-4 bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
            <p className="text-lg text-gray-700">
              Propina:{" "}
              <span className="font-semibold text-blue-700">
                LPS.{tip.toFixed(2)}
              </span>
            </p>
            <p className="text-lg text-gray-700">
              Total a pagar:{" "}
              <span className="font-semibold text-blue-700">
                LPS.{total.toFixed(2)}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
