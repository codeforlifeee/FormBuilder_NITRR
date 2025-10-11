"use client";
import { LibraryBig, LineChart, LucidePanelTopBottomDashed, MessageSquare, Shield } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import React, { useEffect, useState } from 'react'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { useUser } from '@clerk/nextjs'
import { db } from '@/app/configs'
import { jsonForms, userResponses } from '@/app/configs/schema'
import { eq, inArray } from 'drizzle-orm'

function SideNav() {
  const menuList = [
    {
      id: 1,
      name: 'My Forms',
      icon: LibraryBig,
      path: '/dashboard'
    },
    {
      id: 2,
      name: 'Responses',
      icon: MessageSquare,
      path: '/dashboard/responses'
    },
    {
      id: 3,
      name: 'Analytics',
      icon: LineChart,
      path: '/dashboard/analytics'
    },
    {
      id: 4,
      name: 'Upgrade',
      icon: Shield,
      path: '/dashboard/upgrades'
    }
  ]

  const path = usePathname();
  const { user } = useUser();
  const [formsCount, setFormsCount] = useState(0);
  const [responsesCount, setResponsesCount] = useState(0);
  const planLimit = 3; // keeps your "Out of 3" UI consistent

  useEffect(() => {
    console.log(path);
  }, [path])

  useEffect(() => {
    if (!user) {
      setFormsCount(0);
      setResponsesCount(0);
      return;
    }
    const loadCounts = async () => {
      const email = user?.primaryEmailAddress?.emailAddress;
      if (!email) return;

      // fetch forms created by this user
      const forms = await db
        .select({ id: jsonForms.id })
        .from(jsonForms)
        .where(eq(jsonForms.createdBy, email));

      setFormsCount(forms.length);

      // fetch responses for those form ids
      const ids = forms.map(f => f.id);
      if (ids.length === 0) {
        setResponsesCount(0);
        return;
      }

      const resps = await db
        .select({ id: userResponses.id })
        .from(userResponses)
        .where(inArray(userResponses.formId, ids));

      setResponsesCount(resps.length);
    };
    loadCounts();
  }, [user]);

  const progressValue = Math.min(Math.round((formsCount / planLimit) * 100), 100);

  return (
    <div className='h-screen shadow-md border'>
      <div className='p-5'>
        {menuList.map((menu) => (
          <Link href={menu.path} key={menu.id}>
            <h2 className={`flex items-center gap-3 p-4 mb-3
              hover:bg-primary hover:text-white rounded-lg
              cursor-pointer
              ${path == menu.path ? 'bg-primary text-white' : ''}
            `}>
              <menu.icon />
              {menu.name}
            </h2>
          </Link>
        ))}
      </div>
      <div className='fixed bottom-7 p-6 w-64'>
        <Button className='w-full'>+ Create Form</Button>
        <div className='my-7'>
          <Progress value={progressValue}/>
          <h2 className='text-sm mt-2 text-gray-600'>
            <strong>{formsCount} </strong>
            Out of
            <strong> {planLimit}</strong> Forms Created
          </h2>
          <h2 className='text-xs mt-3 text-gray-600'>
            <strong>{responsesCount}</strong> Responses received
          </h2>
        </div>
      </div>
    </div>
  )
}

export default SideNav



