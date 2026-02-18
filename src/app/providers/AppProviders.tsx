import { Provider, useDispatch } from "react-redux";
import { store } from "@/app/store";
import { useEffect } from "react";
import { tokenService } from "@/features/auth/utils/token";
import { restoreSession } from "@/features/auth/slice";
import type { User } from "@/features/auth/types";

type Props = {
  children: React.ReactNode;
};

const AuthInitializer = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = tokenService.getAccessToken();
    if (token && !tokenService.isExpired(token)) {
      try {
        // Simple JWT decode to recover user info
        // In a real app, you might want to call a /me endpoint instead
        const payload = JSON.parse(atob(token.split(".")[1]));
        
        const user: User = {
          id: payload.id || payload.sub || "user-id",
          email: payload.email || "",
          name: payload.name || "User",
          token: token,
          isEmailVerified: payload.isEmailVerified
        };
        
        dispatch(restoreSession(user));
      } catch (e) {
        console.error("Failed to restore auth session:", e);
        tokenService.clearTokens();
      }
    }
  }, [dispatch]);

  return <>{children}</>;
};

export const AppProviders = ({ children }: Props) => {
  return (
    <Provider store={store}>
      <AuthInitializer>
        {children}
      </AuthInitializer>
    </Provider>
  );
};
