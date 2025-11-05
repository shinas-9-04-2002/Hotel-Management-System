import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function WaiterDashboard() {
    const [foods, setFoods] = useState([]);
    const [tableNumber, setTableNumber] = useState("");
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newFood, setNewFood] = useState({ name: "", price: "" });
    const navigate = useNavigate();

    // Fetch food items
    const fetchFoods = async () => {
        try {
            const res = await API.get("/foods");
            if (Array.isArray(res.data)) setFoods(res.data);
        } catch (err) {
            console.error("Error fetching foods:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    // Add food item to order list
    const addItem = (food) => {
        setItems((prevItems) => {
            const existing = prevItems.find((i) => i.name === food.name);
            if (existing) {
                return prevItems.map((i) =>
                    i.name === food.name
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            } else {
                return [
                    ...prevItems,
                    { name: food.name, quantity: 1, price: food.price },
                ];
            }
        });
    };

    const removeItem = (foodName) => {
        setItems((prev) => prev.filter((i) => i.name !== foodName));
    };

    const handleSubmit = async () => {
        if (!tableNumber || items.length === 0) {
            alert("⚠️ Please add table number and items.");
            return;
        }
        try {
            await API.post("/orders/add", { tableNumber, items });
            alert("✅ Order submitted!");
            setItems([]);
            setTableNumber("");
        } catch (err) {
            console.error("Submit error:", err);
            alert("❌ Failed to submit order.");
        }
    };

    // 🟢 Add new food item to backend
    const handleAddFood = async () => {
        if (!newFood.name || !newFood.price) {
            alert("Please fill in both fields");
            return;
        }
        try {
            await API.post("/foods/add", newFood);
            
            setShowModal(false);
            setNewFood({ name: "", price: "" });
            fetchFoods();
        } catch (err) {
            console.error("Error adding food:", err);
            alert("❌ Failed to add food");
        }
    };

    const totalAmount = items.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    if (loading)
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-lg text-gray-600">Loading menu...</p>
            </div>
        );

    return (
        <div className="p-6 bg-[url(https://images.pexels.com/photos/8738013/pexels-photo-8738013.jpeg)] bg-no-repeat bg-cover min-h-screen relative">
            <div className="bg-[rgba(255,255,255,0.7)] backdrop-blur-md shadow-lg p-7 rounded-2xl mb-5 flex justify-between fixed w-[95%]  z-40">
                <h1 className="text-3xl font-bold text-indigo-600 ">
                    🍽️ Waiter Dashboard
                </h1>
                <button
                    onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        navigate("/");
                    }}
                    className="px-2   rounded-xl bg-red-600 text-white font-semibold shadow-lg hover:scale-105 transition cursor-pointer "
                >
                    Logout
                </button>
            </div>

            <div  className="grid md:grid-cols-2 gap-6 relative top-40">
                {/* Food Menu */}
                <div className="bg-white p-5 rounded-xl shadow-md">
                    <h2 className="text-xl font-semibold mb-3 text-center underline text-blue-800">
                        Food Menu
                    </h2>
                    {foods.length === 0 ? (
                        <p className="text-gray-500 text-center">
                            No foods available.
                        </p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {foods.map((food) => (
                                <button
                                    key={food._id}
                                    onClick={() => addItem(food)}
                                    className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold hover:scale-105 transition cursor-pointer"
                                >
                                    {food.name}
                                    <br />
                                    <span className="text-sm">
                                        ₹{food.price}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Current Order */}
                <div className="bg-white p-5 rounded-xl shadow-md  ">
                    <h2 className="text-2xl font-semibold mb-3 text-indigo-800">
                        Current Order
                    </h2>
                    <input
                        type="number"
                        placeholder="Enter Table Number"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        className="w-full p-3 mb-5 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none"
                    />
                    <ul className="border p-3 rounded bg-gray-50 mb-3 max-h-64 overflow-y-auto">
                        {items.length === 0 ? (
                            <p className="text-indigo-800 text-center">
                                No items added yet.
                            </p>
                        ) : (
                            items.map((item, i) => (
                                <li
                                    key={i}
                                    className="flex justify-between items-center py-2 border-b last:border-none"
                                >
                                    <span>
                                        {item.name} × {item.quantity}
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <span className="font-semibold text-green-600">
                                            ₹{item.price * item.quantity}
                                        </span>
                                        <button
                                            onClick={() =>
                                                removeItem(item.name)
                                            }
                                            className="text-red-500 hover:text-red-700 text-sm"
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>

                    <div className="flex justify-between font-semibold mb-3 text-lg">
                        <span>Total:</span>
                        <span>₹{totalAmount}</span>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={handleSubmit}
                            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer"
                        >
                            Submit
                        </button>
                        <button
                            onClick={() => setItems([])}
                            className="flex-1 cursor-pointer bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </div>

            <button
                onClick={() => setShowModal(true)}
                className="fixed bottom-9 left-170 cursor-pointer bg-green-600 hover:bg-green-700 text-white w-12 h-12 rounded-full shadow-lg text-3xl flex items-center justify-center hover:scale-105 "
            >
                <div className="relative bottom-1 left-.5 ">+</div>
            </button>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl shadow-lg w-80">
                        <h2 className="text-xl font-semibold text-center mb-4">
                            Add New Food
                        </h2>
                        <input
                            type="text"
                            placeholder="Food Name"
                            value={newFood.name}
                            onChange={(e) =>
                                setNewFood({ ...newFood, name: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md 
             border border-white/20 text-black placeholder-black border-2/60 
             focus:outline-none focus:ring-2 focus:ring-blue-500 
             transition-all duration-300 mb-5 outline-1"
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={newFood.price}
                            onChange={(e) =>
                                setNewFood({
                                    ...newFood,
                                    price: e.target.value,
                                })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md 
             border border-white/20 text-black placeholder-black border-2/60 
             focus:outline-none focus:ring-2 focus:ring-blue-500 
             transition-all duration-300 mb-5 outline-1 "
                        />
                        <div className="flex justify-between">
                            <button
                                onClick={handleAddFood}
                                className="bg-indigo-700 text-white px-4 cursor-pointer py-2 rounded hover:bg-indigo-600"
                            >
                                Add
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="bg-red-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
