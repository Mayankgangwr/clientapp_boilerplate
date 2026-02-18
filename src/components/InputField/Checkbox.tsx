import clsx from "clsx";
import React from "react";

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  className = "",
  ...props
}) => {
  return (
    <label className={clsx("flex items-center space-x-2", className)}>
      <input
        type="checkbox"
        className={"cursor-pointer h-4 w-4 accent-[#8b7bff] rounded "}
        {...props}
      />
      <span className="text-white">{label}</span>
    </label>
  );
};


export default Checkbox;