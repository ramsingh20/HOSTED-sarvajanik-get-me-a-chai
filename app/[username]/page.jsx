import PaymentPage from '@/components/PaymentPage'
import { notFound } from 'next/navigation'
import React from 'react'
import connectDb from "@/db/connectDb"
import User from "@/models/Users"

const Username = async ({params}) => {
  const { username } = await params

  // if the username is not present in the database, show a 404 page
  const checkUser = async () => {
    await connectDb()
    const u = await User.findOne({ username: username})
    if (!u) {
      return notFound()
    }
  }

  await checkUser()

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username

export async function generateMetadata({ params }) {
  const { username } = await params
  return {
    title: `Support ${username} - Get me A Chai`,
  }
}