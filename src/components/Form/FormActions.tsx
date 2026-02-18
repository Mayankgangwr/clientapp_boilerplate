import React from "react";

export const FormActions = ({ children }: { children: React.ReactNode }) => (
  <div className="flex justify-end items-center gap-3">
    {children}
  </div>
);
