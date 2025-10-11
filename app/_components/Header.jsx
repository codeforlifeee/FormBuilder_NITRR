// "use client"
// import React, { useEffect } from 'react'
// import Image from 'next/image'
// import { Button } from '@/components/ui/button'
// import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
// import Link from 'next/link'


// function Header() {
//     const { user, isSignedIn } = useUser();
//     const path = usePathname();
//     useEffect(()=>{
//         console.log(path)
//     },[])
//   return !path.includes('nitrr-form') &&  (
//     <div className='p-5 border-b shadow-sm'>
//         <div className='flex items-center justify-between'>
//             <Image src={'/logo.svg'} 
//             width={30} height={30} alt='logo' />
//             {isSignedIn?
//             <div className='flex items-center gap-5'>
//                 <Link href={'/dashboard'}>
//                     <Button variant="outline">DashBoard</Button>
                
//                 </Link>
//                 <UserButton/>

//             </div>:
//             <SignInButton>
//                 <Button>Get Started</Button>
//             </SignInButton>
//             }
//         </div>
//     </div>
//   )
// }

// export default Header

"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation"; // ✅ missing import added

function Header() {
  const { user, isSignedIn } = useUser();
  const path = usePathname();

  useEffect(() => {
    console.log("Current path:", path);
  }, [path]);

  // ✅ Hide Header on public /nitrr-form/[formId] routes
  if (path.includes("nitrr-form")) return null;

  return (
    <div className="p-5 border-b shadow-sm bg-white sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" width={35} height={35} alt="logo" />
          <h1 className="font-semibold text-lg text-gray-800">
            NITRR Form Builder
          </h1>
        </div>

        {isSignedIn ? (
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
            <UserButton afterSignOutUrl="/" />
          </div>
        ) : (
          <SignInButton>
            <Button>Get Started</Button>
          </SignInButton>
        )}
      </div>
    </div>
  );
}

export default Header;
