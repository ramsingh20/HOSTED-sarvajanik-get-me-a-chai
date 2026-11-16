import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

const Dashboard = () => {
    const router = useRouter()
    const { data: session } = useSession()
    const [form, setForm] = useState({})
    
    useEffect(() => {
    
        if(!session) {
            router.push("/login")
        }
    }, [router, session])
    
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard