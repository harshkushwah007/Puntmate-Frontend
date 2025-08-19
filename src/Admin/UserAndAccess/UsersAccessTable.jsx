import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";

const users = [
  {
    id: 1,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Inactive",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Inactive",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 5,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 6,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Inactive",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 7,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Active",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 8,
    name: "Devon Lane",
    email: "cedennar@gmail.com",
    role: "Lorem Ipsum",
    status: "Inactive",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

const UsersAccessTable = () => {
  return (
    <div className="w-full overflow-x-auto px-2 sm:px-4">
      <table className="w-full min-w-[600px] table-auto text-left">
        <thead>
          <tr className="text-gray-400 text-sm">
            <th className="py-3">S.No</th>
            <th className="py-3">Username</th>
            <th className="py-3">Email ID</th>
            <th className="py-3">Role</th>
            <th className="py-3">Status</th>
            <th className="py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr
              key={user.id}
              className="border-b border-white/10 last:border-none hover:bg-white/5 odd:bg-[#1A1A1A]"
            >
              <td className="py-4 pl-2 text-sm w-[50px]">0{idx + 1}.</td>
              <td className="py-4 text-sm font-medium">
                <div className="flex items-center gap-3">
                  <img
                    src={user.image}
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  {user.name}
                </div>
              </td>
              <td className="py-4 text-sm">{user.email}</td>
              <td className="py-4 text-sm">{user.role}</td>
              <td className="py-4">
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    user.status === "Active"
                      ? "bg-[#D7FFB9] text-[#3B770E]"
                      : "bg-[#FFB9B9] text-[#770E0E]"
                  }`}
                >
                  {user.status}
                </span>
              </td>
              <td className="py-4">
                <BsThreeDotsVertical className="text-lg cursor-pointer text-gray-400 hover:text-white" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersAccessTable;
