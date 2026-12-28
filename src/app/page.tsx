import { connection } from "next/server";
import Home from "@/components/Home";

// Next.js replaces process.env.NEXT_PUBLIC_* with its build-time value. Looking
// the name up through a variable reads the environment the server runs in.
const referenceDateKey = "NEXT_PUBLIC_REFERENCE_DATE";

export default async function Page() {
  await connection(); // Render per request, so a restart is enough to change it
  const fallbackDob =
    process.env[referenceDateKey] || process.env.NEXT_PUBLIC_REFERENCE_DATE;
  return <Home fallbackDob={fallbackDob} />;
}
