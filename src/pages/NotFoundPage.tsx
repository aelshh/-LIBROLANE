import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <h1 className="text-4xl font-bold text-charcoal">404</h1>
      <p className="mt-2 text-muted">Page not found</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-sidebar-active px-4 py-2 text-sm font-medium text-charcoal no-underline hover:bg-hover hover:no-underline"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
