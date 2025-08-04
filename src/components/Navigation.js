"use client";

import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

function Navigation() {
  const { data: session } = useSession();
  return (
    <header className="flex items-center justify-between px-16 py-5 bg-amber-400">
      <p className="text-2xl font-semibold text-amber-100">WanderList</p>
      <nav>
        <ul className="font-semibold text-amber-700  transition flex items-center justify-between">
          <li className="mr-4 hover:text-amber-900">
            <Link href="/">
              {!session ? (
                <span>Guest User</span>
              ) : (
                <span className="flex items-center justify-between">
                  <Image
                    src={session.user.image}
                    width={40}
                    height={40}
                    alt="logo"
                    className="rounded-full mr-3.5"
                  />
                  <p>{session.user.name}</p>
                </span>
              )}
            </Link>
          </li>
          {session && (
            <>
              <li className="hover:text-amber-900 mr-4">
                <Link href="/">Home</Link>
              </li>
              <li className="hover:text-amber-900 mr-4">
                <Link href="/history">History</Link>
              </li>
              <li className="hover:text-amber-900">
                <Link href="/" onClick={()=>signOut()}>Logout</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navigation;
