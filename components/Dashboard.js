'use client'
import { fetchuser, updateProfile } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { Bounce, ToastContainer, toast } from 'react-toastify';

const Dashboard = () => {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [form, setForm] = useState({})
  const [loadError, setLoadError] = useState("")
  
  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.replace("/login")
      return
    }

    const username = session.user?.username
    if (!username) return

    let active = true
    fetchuser(username)
      .then((user) => {
        if (!active) return
        if (!user) {
          setLoadError("Could not find your account. Please sign out and sign in again.")
          return
        }
        setForm(user)
      })
      .catch((error) => {
        console.error("Failed to load dashboard user:", error)
        if (active) setLoadError("Could not load your account. Please try again.")
      })

    return () => {
      active = false
    }
  }, [router, session, status])

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    await updateProfile(e, session.user.username)
    toast('Profile updated!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
    // e.preventDefault()
    // send the form data to the server
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce} />

      <div className='container mx-auto py-5 px-6'>
        <h1 className='text-center my-5 text-3xl font-bold'>Welcome to your Dashboard</h1>
        {session && !session.user?.username && (
          <p role="alert" className="text-center text-red-400">
            Your account username is missing. Please sign out and sign in again.
          </p>
        )}
        {loadError && <p role="alert" className="text-center text-red-400">{loadError}</p>}

        <form className='max-w-2xl mx-auto' action={handleSubmit}>
          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Name</label>
            <input 
              value={form.name ? form.name : ""}
              onChange={handleChange}
              name='name'
              type="text"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Email</label>
            <input 
              value={form.email ? form.email : ""}
              onChange={handleChange}
              name='email'
              type="text"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Username</label>
            <input 
              value={form.username ? form.username : ""}
              onChange={handleChange}
              name='username'
              type="text"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Profile Picture</label>
            <input 
              value={form.profilepic ? form.profilepic : ""}
              onChange={handleChange}
              name='profilepic'
              type="url"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Cover Picture</label>
            <input 
              value={form.coverpic ? form.coverpic : ""}
              onChange={handleChange}
              name='coverpic'
              type="url"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Razorpay Id</label>
            <input 
              value={form.razorpayid ? form.razorpayid : ""}
              onChange={handleChange}
              name='razorpayid'
              type="text"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-2'>
            <label className='block mb-2 text-sm font-medium text-gray-900 dark:text-white'>Razorpay Secret </label>
            <input 
              value={form.razorpaysecret ? form.razorpaysecret : ""}
              onChange={handleChange}
              name='razorpaysecret'
              type="text"
              className='block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500'
            />
          </div>

          <div className='my-6'>
            <button type='submit' className='block w-full p-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:ring-4 focus:outline-none dark:focus:ring-blue-800 font-medium text-sm'>Save</button>
          </div>
        </form>
      </div>
    </>

  )
}

export default Dashboard