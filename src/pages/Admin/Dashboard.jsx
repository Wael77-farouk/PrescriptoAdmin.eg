import React, { useContext, useEffect, useState } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const AdminDashboard = () => {
  const { aToken, getDashData, dashData } = useContext(AdminContext);
  const { slotDateFormat } = useContext(AppContext);

  const [latestAppointments, setLatestAppointments] = useState([]);

  // جلب البيانات أول ما التوكن يكون موجود
  useEffect(() => {
    if (aToken) {
      getDashData();
    }
  }, [aToken]);

  // تحديث أحدث المواعيد لما تتغير الداتا
  useEffect(() => {
    if (dashData?.latestAppointments) {
      setLatestAppointments(dashData.latestAppointments);
    }
  }, [dashData]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* الإحصائيات العلوية */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition">
            <img src={assets.doctor_icon} alt="Doctors" className="w-12 h-12" />
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {Number(dashData?.doctors) || 0}
              </p>
              <p className="text-gray-500">Doctors</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition">
            <img
              src={assets.appointments_icon}
              alt="Appointments"
              className="w-12 h-12"
            />
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {Number(dashData?.appointments) || 0}
              </p>
              <p className="text-gray-500">Appointments</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white shadow-md rounded-2xl p-5 hover:shadow-lg transition">
            <img src={assets.patients_icon} alt="Patients" className="w-12 h-12" />
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {Number(dashData?.patients) || 0}
              </p>
              <p className="text-gray-500">Patients</p>
            </div>
          </div>
        </div>

        {/* أحدث المواعيد */}
        <div className="bg-white shadow-md rounded-2xl p-6">
          <div className="flex items-center gap-3 border-b pb-4 mb-6">
            <img src={assets.list_icon} alt="List" className="w-6 h-6" />
            <p className="text-lg font-semibold text-gray-800">
              Latest Appointments
            </p>
          </div>

          {latestAppointments.length > 0 ? (
            <div className="space-y-4">
              {latestAppointments.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between 
                             bg-gray-50 p-4 rounded-xl shadow-sm
                             hover:bg-gray-100 hover:scale-[1.02] hover:shadow-md 
                             transition-transform duration-200 ease-in-out"
                >
                  {/* بيانات الدكتور + المريض */}
                  <div className="flex items-center gap-4 mb-3 sm:mb-0">
                    <img
                      src={item.docData?.image}
                      alt="Doctor"
                      className="w-12 h-12 rounded-full border"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">
                        {item.docData?.name || "Unknown Doctor"}
                      </p>
                      <p className="text-sm text-gray-500">
                        Patient: {item.userData?.name || "Unknown"}
                      </p>
                      <p className="text-sm text-gray-400">
                        {slotDateFormat(item.slotDate)}
                      </p>
                    </div>
                  </div>

                  {/* حالة الموعد */}
                  {item.cancelled ? (
                    <p className="text-red-500 text-xs font-medium">Cancelled</p>
                  ) : item.isCompleted ? (
                    <p className="text-green-600 text-xs font-medium">
                      Completed
                    </p>
                  ) : item.approved ? (
                    <p className="text-blue-600 text-xs font-medium">Approved</p>
                  ) : (
                    <p className="text-yellow-600 text-xs font-medium">Pending</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center">No appointments yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
