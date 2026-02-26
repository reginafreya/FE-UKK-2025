import { ReactNode } from "react";

interface IPropMenu {
  id: string;
  path: string;
  label: string;
  icon: ReactNode;
}

let MenuList: IPropMenu[] = [
  {
    id: "dashboard",
    path: "/owner/dashboard",
    label: "Dashboard",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4.5M16.5 21v-4.5a2.25 2.25 0 0 0-2.25-2.25h-4.5A2.25 2.25 0 0 0 7.5 16.5V21"
        />
      </svg>
    ),
  },
  {
    id: "user",
    path: "/owner/user",
    label: "User",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-[#11120D]"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.5 7.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM8.25 9a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0ZM21 14.25a4.5 4.5 0 0 0-9 0m-7.5 0a3 3 0 0 1 6 0"
        />
      </svg>
    ),
  },
  {
    id: "profile",
    path: "/owner/profile",
    label: "My Profile",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0ZM4.5 20.25a8.25 8.25 0 0 1 15 0"
        />
      </svg>
    ),
  },
  {
    id: "kost",
    path: "/owner/kost",
    label: "Daftar Kost",
    icon: (
      // Icon rumah/building
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.75V21h6.25v-5.25h5.5V21H21V10.75l-9-7.5-9 7.5z"
        />
      </svg>
    ),
  },
  {
    id: "history",
    path: "/owner/history",
    label: "History",
    icon: (
      // Icon jam/history
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"
        />
      </svg>
    ),
  },
  {
    id: "booking",
    path: "/owner/booking",
    label: "Booking",
    icon: (
      // Icon calendar/booking
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
        />
      </svg>
    ),
  },
  {
    id: "reviews",
    path: "/owner/reviews",
    label: "Reviews",
    icon: (
      // Icon bintang/review
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
        />
      </svg>
    ),
  },
  {
    id: "Logout",
    path: "/login",
    label: "Logout",
    icon: (
      // Icon keluar/panah keluar
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6 text-#1112OD"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"
        />
      </svg>
    ),
  },
];
export default MenuList;
