import { Outlet } from "react-router";
import {
  redirectIfAuthedMiddleware,
  redirectIfAuthedClientMiddleware,
} from "../middleware/auth";

// SSR: read token from request cookie
export const middleware = [redirectIfAuthedMiddleware()];

// Client navigation: read token from localStorage
export const clientMiddleware = [redirectIfAuthedClientMiddleware()];

export async function loader() {
  return null;
}

export default function PublicLayout() {
  return <Outlet />;
}



