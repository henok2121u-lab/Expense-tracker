import { useEffect, useRef, useState } from "react";

function ExpenseModal({
  isOpen,
  onClose,
  onSave,
}) {
  const categories = [
    "Food",
    "Coffee",
    "Taxi",
    "Rent",
    "Internet",
    "Shopping",
    "Health",
    "Bills",
    "Education",
  ];

  const [selectedCategory,
    setSelectedCategory] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const amountInputRef =
    useRef(null);

  useEffect(() => {
    if (
      selectedCategory &&
      amountInputRef.current
    ) {
      amountInputRef.current.focus();
    }
  }, [selectedCategory]);

  function handleSave() {
    if (
      !selectedCategory ||
      !amount
    )
      return;

    onSave({
      category:
        selectedCategory,
      amount:
        Number(amount),
    });

    setSelectedCategory("");
    setAmount("");
  }

  if (!isOpen) return null;

  return (
    <div className="
      fixed inset-0
      bg-black/40
      flex justify-center
      items-center
      z-50
    ">
      <div className="
        bg-white
        w-[400px]
        rounded-3xl
        p-6
        shadow-2xl
      ">
        <h2 className="
          text-2xl
          font-bold
          mb-5
        ">
          Add Expense
        </h2>

        <p className="
          font-medium mb-3
        ">
          Quick Categories
        </p>

        <div className="
          flex flex-wrap gap-3
          mb-6
        ">
          {categories.map(
            (category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(
                    category
                  )
                }
                className={`
                  px-4 py-2
                  rounded-xl
                  border
                  transition
                  ${
                    selectedCategory ===
                    category
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100"
                  }
                `}
              >
                {category}
              </button>
            )
          )}
        </div>

        <div className="mb-6">
          <label className="
            block mb-2
            font-medium
          ">
            Amount
          </label>

          <input
            ref={
              amountInputRef
            }
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
            className="
              w-full border
              rounded-xl
              px-4 py-3
            "
          />
        </div>

        <div className="
          flex justify-end
          gap-3
        ">
          <button
            onClick={onClose}
            className="
              px-5 py-2
              rounded-xl
              bg-gray-200
            "
          >
            Cancel
          </button>

          <button
            onClick={
              handleSave
            }
            className="
              px-5 py-2
              rounded-xl
              bg-blue-500
              text-white
            "
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExpenseModal;