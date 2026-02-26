"use client";

import { ReactNode } from "react";
import Sidebar from "./sidebar";

// Tipe untuk setiap item menu
type MenuType = {
  id: string;
  icon: ReactNode;
  path: string;
  label: string;
};

// Props untuk komponen ManagerTemplate
type ManagerProp = {
  children: ReactNode;
  title: string;
  menuList: MenuType[];
};

// Komponen utama ManagerTemplate
const ManagerTemplate = ({ children, title, menuList }: ManagerProp) => {
  return (
    <div className="w-full min-h-dvh bg-slate-50">
      <Sidebar menuList={menuList} title={title}>
        {children}
      </Sidebar>
    </div>
  );
};

export default ManagerTemplate;
