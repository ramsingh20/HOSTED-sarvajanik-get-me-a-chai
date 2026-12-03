
"use client"

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Script from "next/script";
import { fetchuser, fetchpayments, initiate } from "@/actions/useractions";
import { useRouter, useSearchParams } from "next/navigation";
import { Bounce, ToastContainer, toast } from 'react-toastify';

const PaymentPage = ({ username }) => {
    // const { data: session } = useSession()
    const [paymentform, setPaymentform] = useState({
        name: "",
        message: "",
        amount: "",
    });
    const [payments, setPayments] = useState([]);
    const [currentUser, setcurrentUser] = useState(null);
    const serachParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
      if (serachParams.get("paymentdone") == "true" ) {
        toast('🦄 Wow so easy!', {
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
      }
      router.push(`/${username}`)
    }, [])

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
      let u = await fetchuser(username)
      setcurrentUser(u)
      let dbpayments = await fetchpayments(username)
      setPayments(dbpayments)
    }


    const pay = async ( amount ) => {
        // Get the order Id
        let order = await initiate(amount, username, paymentform)

        var options = {
            // "key": order.keyId,
            "key": process.env.NEXT_PUBLIC_KEY_ID,
            "amount": order.amount, // Amount is in currency subunits.
            "currency": "INR",
            "name": "Get Me A Chai", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": order.id,
            // "callback_url": `${window.location.origin}/api/razorpay`,
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "<name>", //your customer's name
                "email": "<email>",
                "contact": "<phone>" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }
        var rzp1 = new Razorpay(options);
        rzp1.open();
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
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <div className='cover relative h-64 w-full bg-gradient-to-r from-purple-900 via-slate-800 to-blue-900'>
          <img className='h-full w-full object-cover' src={currentUser?.coverpic} alt="Profile cover" />
        <div className='absolute -bottom-20 right-[38%] md:right-[46%] size-32 overflow-hidden '>
          <img width={150} height={150} className='h-full w-full rounded-full border-2 border-white object-cover' src={currentUser?.profilepic || "/avatar.gif"} alt={`Profile for ${username}`}/>
        </div>
      </div>
      <div className="info flex  justify-center items-center my-24 flex-col gap-2">
        <div className='text-lg font-bold'>
          @{username}
        </div>
        <div className='text-slate-400'>
          let's help {username} get a chai!
        </div>
        <div className='text-slate-400'>
          {payments.length} payments . ₹{payments.reduce((acc, p) => acc + p.amount, 0).toFixed(2)} raised
        </div>
        <div className="payments flex gap-3 w-[80%] mt-11 flex-col md:flex-row">
          <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg p-10 ">
            {/* show list of all the supporters as a leaderboard */}
            <h2 className='text-2xl font-bold my-5'>Top 10 Supporters</h2>
            <ul className='mx-5 text-lg'>
              {payments.length == 0 && <li>No payments yet</li>}
              {payments.map((p) =>{
                return(
                  <li key={p._id} className='my-4 flex gap-2 items-center'>
                    <img width={33} src="/avatar.gif" alt="" />
                    <span>{p.name} donated <span className='font-bold'>₹{p.amount.toFixed(2)}</span> with a message: {p.message}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="makePayments w-full md:w-1/2 bg-slate-900 rounded-lg p-10 ">
            <h2 className='text-2xl font-bold my-5'>Make a Payment</h2>
            <div className='flex gap-2 flex-col'>
              <input onChange={handleChange} value={paymentform.name} name="name" type="text" placeholder="Enter Name" className="w-full rounded-lg p-3 bg-slate-800" />
              <input onChange={handleChange} value={paymentform.message} name="message" type="text" placeholder="Enter Message" className="w-full rounded-lg p-3 bg-slate-800" />
              <input onChange={handleChange} value={paymentform.amount} name="amount" type="text" placeholder="Enter Amount" className="w-full rounded-lg p-3 bg-slate-800" />
              <button onClick={() =>pay(paymentform.amount)} type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl me-2 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-br-md text-sm px-4 py-2.5 text-center leading-5 disabled:opacity-50 disabled:cursor-not-allowed" disabled={paymentform.name.length<3 || paymentform.message.length<3 || paymentform.amount <= 0}>Pay</button>
            </div>
            {/* or choose from these amounts */}
            <div className='flex flex-col md:flex-row gap-2 mt-5'>
              <button className='bg-slate-800 rounded-lg p-3' onClick={()=> pay(5)}>Pay ₹5</button>
              <button className='bg-slate-800 rounded-lg p-3' onClick={()=> pay(10)}>Pay ₹10</button>
              <button className='bg-slate-800 rounded-lg p-3' onClick={()=> pay(20)}>Pay ₹20</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentPage
