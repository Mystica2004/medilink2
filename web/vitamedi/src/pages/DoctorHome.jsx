import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaFileMedical,
  FaCalendarCheck,
  FaUserInjured,
  FaUserMd,
  FaNotesMedical,
  FaArrowRight,
  FaSignOutAlt,
} from "react-icons/fa";
import DoctorDashboardLayout from "./DoctorDashboardLayout";

const DoctorHome = () => {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDoctorData = async () => {
      if (!token) {
        setAuthError(true);
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:5000/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctor(res.data);
      } catch (err) {
        console.error("Failed to fetch doctor data", err);
        if (err.response && err.response.status === 401) {
          setAuthError(true);
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("name");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchDoctorData();
  }, [token]);

  useEffect(() => {
    if (authError) {
      navigate("/login");
    }
  }, [authError, navigate]);

  const handleNavigation = (route) => {
    navigate(route);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    navigate("/login");
  };

  const actions = [
    {
      icon: <FaFileMedical size={28} className="text-white" />,
      title: "View Reports",
      desc: "Access patient reports and OCR summaries.",
      route: "/doctor-dashboard",
      bg: "from-blue-500 to-blue-600",
    },
    {
      icon: <FaCalendarCheck size={28} className="text-white" />,
      title: "Manage Appointments",
      desc: "Approve or reschedule patient bookings.",
      route: "/doctor-appointments",
      bg: "from-teal-500 to-teal-600",
    },
    {
      icon: <FaUserInjured size={28} className="text-white" />,
      title: "View Patients",
      desc: "Browse through your patient records.",
      route: "/doctor-patients",
      bg: "from-purple-500 to-purple-600",
    },
  ];

  const stats = [
    {
      title: "Appointments Today",
      value: 12,
      icon: <FaCalendarCheck size={20} className="text-green-600" />,
      bg: "bg-green-50",
      border: "border-green-200",
    },
    {
      title: "Patients This Week",
      value: 48,
      icon: <FaUserMd size={20} className="text-purple-600" />,
      bg: "bg-purple-50",
      border: "border-purple-200",
    },
    {
      title: "Pending Reports",
      value: 5,
      icon: <FaNotesMedical size={20} className="text-red-500" />,
      bg: "bg-red-50",
      border: "border-red-200",
    },
  ];

  if (loading) {
    return (
      <DoctorDashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </DoctorDashboardLayout>
    );
  }

  if (authError) return null;

  return (
    <DoctorDashboardLayout>
      <div className="relative min-h-screen pb-16">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back, Dr. {doctor?.name || localStorage.getItem("name")}
          </h1>
          <p className="text-gray-600 text-lg">
            Here’s what’s happening with your practice today.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-sm p-6 border ${item.border} transition-all hover:shadow-lg hover:-translate-y-1 duration-200`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{item.title}</p>
                    <p className="text-3xl font-bold text-gray-800">{item.value}</p>
                  </div>
                  <div className={`w-14 h-14 rounded-full ${item.bg} flex items-center justify-center`}>{item.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {actions.map((item, index) => (
              <div key={index} onClick={() => handleNavigation(item.route)} className="cursor-pointer group">
                <div
                  className={`bg-gradient-to-br ${item.bg} rounded-2xl shadow-lg p-6 h-full transition-all transform group-hover:scale-[1.03] group-hover:shadow-xl`}
                >
                  <div className="flex flex-col h-full">
                    <div className="mb-6">{item.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-blue-100 mb-4 flex-grow">{item.desc}</p>
                    <div className="flex items-center text-white font-medium group-hover:translate-x-1 transition-transform">
                      <span>Access</span>
                      <FaArrowRight className="ml-2" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Appointments */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Today's Schedule</h2>
            <button
              onClick={() => handleNavigation("/doctor-appointments")}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All <FaArrowRight className="ml-1 text-sm" />
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="divide-y divide-gray-100">
              {[
                { time: "9:00 AM", name: "Michael Chen", type: "Follow-up" },
                { time: "10:30 AM", name: "Emma Rodriguez", type: "Consultation" },
                { time: "1:15 PM", name: "Robert Kim", type: "Check-up" },
              ].map((appointment, index) => (
                <div key={index} className="flex items-center justify-between py-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-semibold">
                        {appointment.time.split(":")[0]}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{appointment.name}</p>
                      <p className="text-sm text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="text-gray-500 font-medium">{appointment.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Logout Button */}
        <button
          onClick={handleLogout}
          className="fixed bottom-6 left-6 bg-red-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-red-600 transition-all flex items-center gap-2"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </DoctorDashboardLayout>
  );
};

export default DoctorHome;
