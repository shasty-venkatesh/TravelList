"use client";

import Home from "@/components/Home";
import LoginButton from "@/components/LoginButton";
import { useSession } from "next-auth/react";

function Page() {
  const { data: session } = useSession();
  return (
    <div className="flex justify-center items-center flex-col h-[80vh]">
      {!session ? (
        <>
          <h1 className="text-5xl mb-10 capitalize font-extrabold text-amber-950">
            The Ultimate Packing List Website
          </h1>
          <LoginButton />
        </>
      ) : (
        <Home />
      )}
    </div>
  );
}

export default Page;
