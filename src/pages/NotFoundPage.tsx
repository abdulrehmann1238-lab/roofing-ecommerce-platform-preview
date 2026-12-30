import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { HomeownerLayout } from '../layouts/HomeownerLayout';

export function NotFoundPage() {
  return (
    <HomeownerLayout>
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
        <p className="font-heading text-xs font-bold tracking-[0.2em] text-[#A77C55] uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#282B29]">
          This page could not be found.
        </h1>
        <p className="mt-3 text-sm text-[#777A74]">
          The route you requested does not exist in this demonstration.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#26352F] px-6 py-3 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
        >
          <Home className="h-4 w-4" />
          Return to Homepage
        </Link>
      </div>
    </HomeownerLayout>
  );
}
