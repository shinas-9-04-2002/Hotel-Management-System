import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function BillingDashboard() {
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    const fetchOrders = async () => {
        const res = await API.get("/orders");
        setOrders(res.data);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const downloadBill = async (id) => {
        const res = await API.get(`/bills/download/${id}`, {
            responseType: "blob",
        });
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "bill.pdf");
        document.body.appendChild(link);
        link.click();
    };

    return (
        <div className="p-6 bg-[url(https://images.pexels.com/photos/12935074/pexels-photo-12935074.jpeg)]  bg-no-repeat bg-cover h-screen">
            <div className="bg-[rgba(255,255,255,0.7)] backdrop-blur-md   shadow-lg p-7 rounded-2xl  mb-5 flex justify-between px-18 fixed w-[95%]  z-40">
                <h1 className="text-3xl text-center font-bold text-indigo-600">
                    Billing Dashboard
                </h1>
                <button
                    onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        navigate("/");
                    }}
                    className="px-6 py-3 rounded-xl bg-red-600 backdrop-blur-md border border-white/10
             text-white font-semibold shadow-lg transition-all duration-300
              hover:scale-105 active:scale-95 cursor-pointer"
                >
                    Logout
                </button>
            </div>
            <div className="overflow-x-auto relative top-35 ">
                <table
                    className="min-w-full border-separate border-spacing-y-4 border-spacing-x-0 
                   bg-transparent  shadow-lg rounded-3xl text-xl"
                >
                    <thead>
                        <tr className="bg-black/40 text-white rounded-3xl">
                            <th className="p-3 text-center">Table</th>
                            <th className="p-3 text-center">Waiter</th>
                            <th className="p-3 text-center">Total</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map((o) => (
                            <tr
                                key={o._id}
                                className="bg-black/40 backdrop-blur-md text-white rounded-xl shadow-md
                   hover:bg-black/60 transition-all duration-300"
                            >
                                <td className="text-center p-3">
                                    {o.tableNumber}
                                </td>
                                <td className="p-3 text-center">
                                    {o.waiterId?.username}
                                </td>
                                <td className="p-3 text-center">
                                    ₹{o.totalAmount}
                                </td>
                                <td className="p-3 text-center">
                                    <button
                                        onClick={() => downloadBill(o._id)}
                                        className="w-30 cursor-pointer py-3 rounded-lg bg-gradient-to-r from-blue-800 to-indigo-600 
                       text-white font-semibold shadow-md hover:scale-105 active:scale-95 
                       transition-transform duration-300"
                                    >
                                         Bill
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
