import { useEffect } from "react";
import { useMeQuery } from "./authApi";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearCredentials, selectAuthToken, setUser } from "../../store/slices/authSlice";

/**
 * If we have a token, fetch /auth/me once to hydrate the current user.
 * Keeps auth state consistent after refresh.
 */
export function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectAuthToken);

  const { data, error } = useMeQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (data?.user) {
      dispatch(setUser(data.user));
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (error?.status === 401) {
      dispatch(clearCredentials());
    }
  }, [dispatch, error]);

  return null;
}





