"use client";

import githubLogo from "@/image/githubLogo.png";
import { signIn, useSession } from "next-auth/react";
import Image from "next/image";
import { useContext, useEffect } from "react";
import CheckListContext from "./useCheckList";

function LoginButton() {
  const { checkList, setCheckList } = useContext(CheckListContext);
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user) {
      setCheckList({ user: session.user.name, email: session.user.email });
    }
  }, [session]);

  return (
    <div
      onClick={() => signIn("github")}
      className="w-[17rem] flex justify-between items-center px-5 py-3 border-2 cursor-pointer"
    >
      <p className="text-[1.2rem] font-medium text-stone-900">
        Login with GitHub
      </p>
      <Image src={githubLogo} width={40} height={40} alt="logo" />
    </div>
  );
}

export default LoginButton;
