import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-4xl font-bold text-foreground">404</h1>
      <p className="mt-2 text-muted-foreground">This page was not found.</p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-[#e07800] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#ff9900]"
      >
        Back to Home
      </Link>
    </div>
  );
}
