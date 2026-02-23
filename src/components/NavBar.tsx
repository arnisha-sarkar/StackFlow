import Link from "next/link";

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="text-xl font-bold">MyLogo</div>

      <div className="flex gap-6">
        <Link href="/" className="hover:text-blue-400">
          Home
        </Link>

        {/* যদি ইউজার লগইন না করা থাকে */}

        <Link href="/login" className="hover:text-blue-400">
          Login
        </Link>

        <>
          <Link href="/dashboard" className="hover:text-blue-400">
            Dashboard
          </Link>
          <Link href="/profile" className="hover:text-blue-400">
            Profile
          </Link>
          <button className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">
            Logout
          </button>
        </>
      </div>
    </nav>
  );
};

export default NavBar;
