"use client";

import { SessionProvider } from "next-auth/react";

function ClientProvider({ children }) {
  return (
    <div>
      <SessionProvider>{children}</SessionProvider>
    </div>
  );
}

export default ClientProvider;
