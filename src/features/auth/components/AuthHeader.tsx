import { Link } from "react-router-dom";
import type { FC } from "react";

type AuthHeaderProps = {
  title: string;
  subtitle?: string;
  helperText?: string;
  linkText?: string;
  linkTo?: string;
  className?: string;
};

const AuthHeader: FC<AuthHeaderProps> = ({
  title,
  subtitle,
  helperText,
  linkText,
  linkTo,
  className = "",
}) => {
  const showHelperLink = helperText && linkText && linkTo;

  return (
    <div className={`mb-3 md:mb-3 lg:mb-4 ${className}`}>
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
        {title}
      </h1>

      {subtitle && (
        <p className="text-sm md:text-base text-white/60 leading-relaxed">
          {subtitle}
        </p>
      )}

      {showHelperLink && (
        <p className="text-xs md:text-sm text-white/60">
          {helperText}{" "}
          <Link
            to={linkTo}
            className="text-blue-400 hover:text-blue-300 underline font-medium transition-colors duration-200"
          >
            {linkText}
          </Link>
        </p>
      )}
    </div>
  );
};

export default AuthHeader;