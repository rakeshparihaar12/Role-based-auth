import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext"
import Axios from '../services/axios'
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
    const { token, user, logout } = useAuth()

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    const [allUsers, setAllUsers] = useState([]);

    useEffect(() => {
        const fetchProfile = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                if (user?.role === "admin") {
                    const res = await Axios.get("auth/admin/users", {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });

                    setAllUsers(res.data.users);
                } else {
                    const res = await Axios.get("/auth/me", {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });

                    setProfile(res.data.user || res.data);
                }

            } catch (err) {
                toast.error(
                    err.response?.data?.message || "Failed to load dashboard."
                );
            } finally {
                setLoading(false);
            }
        };
        fetchProfile()
    }, [token,user?.role])

    const currentUser = profile || user;
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-600">
                Loading your dashboard...
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
                            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                                Logged in
                            </span>
                        </div>
                        <p className="text-gray-600 mt-1">
                            Welcome, <span className="font-semibold text-gray-900">{currentUser?.name}</span>
                        </p>
                    </div>

                    {logout && (
                        <button
                            onClick={handleLogout}
                            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors cursor-pointer"
                        >
                            Logout
                        </button>
                    )}
                </div>

                {/* Profile Details Card */}
                {/* Admin Users Table */}
                {user?.role === "admin" && (
                    <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            All Registered Users ({allUsers.length})
                        </h2>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="p-3 text-sm font-semibold">Name</th>
                                        <th className="p-3 text-sm font-semibold">Email</th>
                                        <th className="p-3 text-sm font-semibold">Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {allUsers.map((item) => (
                                        <tr key={item._id} className="border-t">
                                            <td className="p-3">{item.name}</td>
                                            <td className="p-3">{item.email}</td>
                                            <td className="p-3 capitalize">{item.role}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}


                {currentUser && (
                    <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 pb-3 border-b border-gray-100">
                            Profile Details
                        </h2>

                        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="rounded-xl bg-gray-50 p-4 border border-gray-100">
                                <dt className="text-xs font-medium uppercase text-gray-500">Name</dt>
                                <dd className="mt-1 text-base font-semibold text-gray-900">
                                    {currentUser.name}
                                </dd>
                            </div>

                            <div className="rounded-xl bg-gray-50 p-4 border border-gray-100">
                                <dt className="text-xs font-medium uppercase text-gray-500">Email</dt>
                                <dd className="mt-1 text-base font-semibold text-gray-900 break-all">
                                    {currentUser.email}
                                </dd>
                            </div>

                            <div className="rounded-xl bg-gray-50 p-4 border border-gray-100">
                                <dt className="text-xs font-medium uppercase text-gray-500">Role</dt>
                                <dd className="mt-1">
                                    <span className="inline-block rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-0.5 text-xs font-semibold capitalize">
                                        {currentUser.role}
                                    </span>
                                </dd>
                            </div>
                        </dl>
                    </div>
                )}

                {!currentUser && (
                    <p className="mt-6 text-center text-red-600">
                        Unable to load profile details.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Dashboard
