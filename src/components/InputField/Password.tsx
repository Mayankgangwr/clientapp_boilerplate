import { Eye, EyeOff } from "lucide-react";
import Input from "./Input";
import { useState } from "react";

const Password = (props: React.ComponentProps<typeof Input>) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      <Input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        {...props}
      />
      {showPassword ? (
        <EyeOff
          className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
          onClick={() => setShowPassword(false)}
        />
      ) : (
        <Eye
          className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40"
          onClick={() => setShowPassword(true)}
        />
      )}
    </>
  );
};

export default Password;
