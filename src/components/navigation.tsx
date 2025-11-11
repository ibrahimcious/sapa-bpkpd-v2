import {
  SignInButton,
  SignOutButton,
  SignUpButton,
  SignedIn,
  SignedOut,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Image from "next/image";


export const Navigation = () => {
  return (
    <nav className="border-b border-[var(--foreground)]/10">
      <div className="flex container h-16 items-center justify-between px-4  mx-auto">
        <div className="text-xl font-semibold flex items-center">
          <Image
            src="/pasuruan.png"
            alt="Pasuruan"
            width={40}
            height={50}
          />
          SAPA-BPKPD</div>

        <div className="flex gap-2">
          <SignedOut>
            <SignInButton mode="modal" forceRedirectUrl="/chat/user">
              <Button>Masuk</Button>
            </SignInButton>
            {/* <SignUpButton mode="modal">
              <Button>Sign Up</Button>
            </SignUpButton> */}
          </SignedOut>

          <SignedIn>
            <SignOutButton>
              <Button variant="outline">Keluar</Button>
            </SignOutButton>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};
