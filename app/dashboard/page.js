import { useSession } from 'next-auth/react'
import React from 'react'

const Dashboard = () => {
    const { data: session } = useSession()

    if(!session) {
        const router = useRouter()
        router.push("/login")
    }

  return (
    <div>Dashboard</div>
  )
}

export default Dashboard