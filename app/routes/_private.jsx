import { Outlet } from "react-router";
import {
  requireAuthMiddleware,
  requireAuthClientMiddleware,
} from "../middleware/auth";

// SSR: read token from request cookie
export const middleware = [requireAuthMiddleware()];

// Client navigation: read token from localStorage
export const clientMiddleware = [requireAuthClientMiddleware()];

// Ensure the data pipeline runs so middleware executes on navigations.
export async function loader() {
  return null;
}

export default function PrivateLayout() {
  return <Outlet />;
}



