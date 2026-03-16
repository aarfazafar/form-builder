'use client';
import SignUp from "@/layouts/sign-up";
/**
 * @version 0.0.1
 * Updated On : January 17, 2026
 * Sign In Page of the application
 */

import useSessionStore from "@/store/session";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const [noUserSession, setNoUserSession] = useState(false);
  const userSession = useSessionStore((state) => state.userSession);
  const router = useRouter();
  useEffect(() => {
    if(userSession) {
      router.push("/")
    }
  }, [userSession])
  return <div className="flex w-full justify-center items-center h-screen">
    {/* {noUserSession && <LoginForm />} */}
    <SignUp />
  </div>;
}
