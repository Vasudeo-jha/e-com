"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as authService from "@/services/auth.service";

export const authKeys = {
  me: ["auth", "me"],
};

/**
 * The logged-in user (null for guests).
 *   const { user, isLoggedIn, isAdmin, isLoading } = useCurrentUser();
 */
export function useCurrentUser() {
  const query = useQuery({
    queryKey: authKeys.me,
    queryFn: authService.getCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const user = query.data ?? null;
  return {
    user,
    isLoading: query.isPending,
    isLoggedIn: !!user,
    isAdmin: user?.role === "ADMIN",
  };
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => queryClient.setQueryData(authKeys.me, user),
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.register,
    onSuccess: (user) => queryClient.setQueryData(authKeys.me, user),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.logout,
    // Forget everything cached for the previous user, even if the call failed.
    onSettled: () => {
      queryClient.clear();
      queryClient.setQueryData(authKeys.me, null);
    },
  });
}
