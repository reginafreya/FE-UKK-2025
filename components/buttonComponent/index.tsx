import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
};

// 🔴 Primary Button
export const ButtonPrimary = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-rose-300 text-white rounded-md py-2 px-4 hover:bg-rose-400 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🔵 Info Button
export const ButtonInfo = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-sky-500 text-white rounded-md py-2 px-4 hover:bg-sky-600 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🟢 Success Button
export const ButtonSuccess = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-[#C17A6B] text-white rounded-md py-2 px-4 hover:bg-[#A86A5E] font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🟡 Warning Button
export const ButtonWarning = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-yellow-500 text-white rounded-md py-2 px-4 hover:bg-yellow-600 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🔴 Danger Button
export const ButtonDanger = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-red-600 text-white rounded-md py-2 px-4 hover:bg-red-700 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🟢 Success Outline Button
export const ButtonSuccessOutline = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-green-50 border border-green-600 text-green-600 rounded-md py-2 px-4 hover:bg-green-100 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🟡 Warning Outline Button
export const ButtonWarningOutline = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-yellow-50 border border-yellow-500 text-yellow-500 rounded-md py-2 px-4 hover:bg-yellow-100 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// 🔵 Info Outline Button
export const ButtonInfoOutline = ({ children, type = "button", onClick, className = "", disabled = false }: Props) => {
  return (
    <button
      className={`text-sm bg-blue-50 border border-blue-600 text-blue-600 rounded-md py-2 px-4 hover:bg-blue-100 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
