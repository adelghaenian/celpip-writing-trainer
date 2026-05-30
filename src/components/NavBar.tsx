import { Link, useLocation } from 'react-router-dom';

export default function NavBar() {
  const { pathname } = useLocation();
  const linkClass = (path: string) =>
    `px-3 py-1.5 rounded text-sm font-medium ${
      pathname === path
        ? 'bg-celpipNavy text-white'
        : 'text-celpipNavy hover:bg-gray-100'
    }`;
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-celpipNavy font-bold text-lg">
        CELPIP Writing Trainer
      </Link>
      <nav className="flex gap-2">
        <Link to="/" className={linkClass('/')}>
          Practice
        </Link>
        <Link to="/dashboard" className={linkClass('/dashboard')}>
          My Attempts
        </Link>
      </nav>
    </div>
  );
}
