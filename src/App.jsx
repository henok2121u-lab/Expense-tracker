import { useEffect, useState } from "react";
import {
  ETHIOPIAN_MONTHS,
  getCurrentEthDate,
  generateMonthDays,
} from "./utils/ethiopianCalendar";
import ExpenseModal from "./components/ExpenseModal";

function App() {
  const today = getCurrentEthDate();

  const [selectedMonth, setSelectedMonth] =
    useState(today.month);

  const [modalOpen, setModalOpen] =
    useState(false);

  const [selectedDay, setSelectedDay] =
    useState(null);

  const [expenses, setExpenses] =
    useState(() => {
      const saved =
        localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : {};
    });

  const days = generateMonthDays(
    today.year,
    selectedMonth
  );

  const categoryStyles = {
    Food: "bg-green-100 text-green-700",
    Taxi: "bg-blue-100 text-blue-700",
    Rent: "bg-red-100 text-red-700",
    Coffee: "bg-amber-100 text-amber-700",
    Internet: "bg-purple-100 text-purple-700",
    Shopping: "bg-pink-100 text-pink-700",
    Health: "bg-emerald-100 text-emerald-700",
    Bills: "bg-orange-100 text-orange-700",
    Education: "bg-indigo-100 text-indigo-700",
  };

  function handleAddExpense(day) {
    setSelectedDay(day);
    setModalOpen(true);
  }

  function handleSaveExpense(expense) {
    setExpenses((prev) => {
      const monthData =
        prev[selectedMonth] || {};
      const dayData =
        monthData[selectedDay] || [];

      return {
        ...prev,
        [selectedMonth]: {
          ...monthData,
          [selectedDay]: [
            ...dayData,
            expense,
          ],
        },
      };
    });

    setModalOpen(false);
  }

  function deleteExpense(
    day,
    index
  ) {
    setExpenses((prev) => {
      const monthData =
        prev[selectedMonth] || {};
      const dayData =
        monthData[day] || [];

      return {
        ...prev,
        [selectedMonth]: {
          ...monthData,
          [day]: dayData.filter(
            (_, i) => i !== index
          ),
        },
      };
    });
  }

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const monthlyTotal =
    Object.values(
      expenses[selectedMonth] || {}
    )
      .flat()
      .reduce(
        (sum, e) =>
          sum + e.amount,
        0
      );

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        {/* HEADER */}
        <div className="mb-6 flex justify-between items-center flex-wrap gap-4">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              የወጪ መከታተያ
            </h1>
            <p className="text-slate-500">
              የኢትዮጵያ ቀን መቁጠሪያ
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">

            <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl">
              <p className="text-xs text-slate-500">
                የወሩ ወጪ
              </p>
              <p className="text-xl font-bold text-emerald-600">
                {monthlyTotal} ብር
              </p>
            </div>

            <div>
              <select
                value={selectedMonth}
                onChange={(e) =>
                  setSelectedMonth(
                    Number(e.target.value)
                  )
                }
                className="border px-3 py-2 rounded-xl text-sm bg-white"
              >
                {ETHIOPIAN_MONTHS.map(
                  (m, i) => (
                    <option
                      key={i}
                      value={i + 1}
                    >
                      {m}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="border rounded-xl overflow-hidden">
          <table className="w-full">

            <thead className="bg-slate-100">
              <tr className="text-sm text-slate-600">
                <th className="px-3 py-2 text-left">
                  ቀን
                </th>
                <th className="px-3 py-2 text-left">
                  ቁጥር
                </th>
                <th className="px-3 py-2 text-left">
                  ወጪዎች
                </th>
                <th className="px-3 py-2 text-left">
                  ድምር
                </th>
              </tr>
            </thead>

            <tbody>
              {days.map((day) => {
                const isToday =
                  selectedMonth === today.month &&
                  day.date === today.day;

                const dayExpenses =
                  expenses[selectedMonth]?.[
                    day.date
                  ] || [];

                const total =
                  dayExpenses.reduce(
                    (s, e) =>
                      s + e.amount,
                    0
                  );

                return (
                  <tr
                    key={day.date}
                    className={`border-b hover:bg-slate-50 transition ${
                      isToday
                        ? "bg-emerald-50 border-l-4 border-emerald-500"
                        : ""
                    }`}
                  >

                    {/* DAY */}
                    <td className="px-3 py-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">
                          {day.dayName}
                        </span>

                        {isToday && (
                          <span className="text-[10px] bg-emerald-600 text-white px-2 py-[2px] rounded-full">
                            Today
                          </span>
                        )}
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="px-3 py-1 text-sm">
                      {day.date}
                    </td>

                    {/* EXPENSES */}
                    <td className="px-3 py-1">
                      <div className="flex justify-between items-center gap-2">

                        <div className="flex flex-wrap gap-1">

                          {dayExpenses.length === 0 ? (
                            <span className="text-xs text-slate-400">
                              —
                            </span>
                          ) : (
                            dayExpenses.map(
                              (e, i) => (
                                <div
                                  key={i}
                                  className={`flex items-center gap-1 px-2 py-[2px] rounded-full text-xs ${
                                    categoryStyles[
                                      e.category
                                    ] ||
                                    "bg-slate-100"
                                  }`}
                                >
                                  <span>
                                    {e.category} {e.amount}
                                  </span>

                                  <button
                                    onClick={() =>
                                      deleteExpense(
                                        day.date,
                                        i
                                      )
                                    }
                                    className="text-red-500 font-bold ml-1"
                                  >
                                    ×
                                  </button>
                                </div>
                              )
                            )
                          )}

                        </div>

                        <button
                          onClick={() =>
                            handleAddExpense(
                              day.date
                            )
                          }
                          className="bg-slate-900 text-white text-xs px-2 py-1 rounded-lg"
                        >
                          + Add
                        </button>

                      </div>
                    </td>

                    {/* TOTAL */}
                    <td className="px-3 py-1 text-sm font-semibold">
                      {total} ብር
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>

        {/* MODAL */}
        <ExpenseModal
          isOpen={modalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          onSave={handleSaveExpense}
        />

      </div>
    </div>
  );
}

export default App;