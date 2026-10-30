"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react"

const Navbar = () => {
  const { data: session } = useSession()
  if(session) {
    return <>
      Signed in as {session.user.email} <br/>
      <button onClick={() => signOut()}>Sign out</button>
    </>
  }
  return (
    <nav className='bg-black text-white flex justify-between px-4 h-16 items-center'>
      <div className="logo font-bold text-lg flex justify-center items-center">
        <img width={44} src="tea.gif" />
        <span>GetMeAChai!</span>
      </div>
      {/* <ul className='flex justify-between gap-4'>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Sign Up</li>
        <li>Login</li>
      </ul> */}
      <div>
        <Link href={"/login"} >
          <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl me-2 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-br-md text-sm px-4 py-2.5 text-center leading-5">Login</button>
        </Link>
      </div>
    </nav>
  )
}

export default Navbar