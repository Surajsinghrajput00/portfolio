import { Link } from "react-router";

export function NotFound() {
  return <div className="py-32"><h1 className="text-3xl font-semibold">Page not found</h1><Link className="text-accent underline" to="/">Back to home</Link></div>;
}
