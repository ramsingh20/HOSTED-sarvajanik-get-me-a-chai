
"use client"

import Script from "next/script"

const PaymentPage = async ({ username }) => {
  const pay = () => {
    const options = {
      key: "YOUR_KEY_ID",
      amount: "50000",
      currency: "INR",
      name: "Acme Corp",
      description: "Test Transaction",
      image: "https://example.com/your_logo",

      order_id: "YOUR_ORDER_ID",

      callback_url: "https://your-website.com/payment-success",

      prefill: {
        name: "John Doe",
        email: "john@example.com",
        contact: "9999999999"
      },

      notes: {
        address: "Razorpay Corporate Office"
      },

      theme: {
        color: "#3399cc"
      }
    }

    const rzp1 = new window.Razorpay(options)
    rzp1.open()
  }

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <button
        onClick={pay}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Pay Now
      </button>

      <div className='cover relative h-64 w-full bg-red-500'>
        <img className='h-full w-full object-cover' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/20.gif?token-hash=EK1brQQlOpY-kVgFsb962p6KyCJo-pbTl4Ct1TF7lyk%3D&token-time=1796342400" alt="Profile cover" />
        <div className='absolute -bottom-20 right-[46%]  '>
          <img width={150} height={150} className='rounded-full border-2 border-white' src="https://img.freepik.com/premium-photo/cute-ginger-cat-sitting-looking-camera-isolated-white-background_270100-2630.jpg?w=2000" alt="Profile avatar" />
        </div>
      </div>
      <div className="info flex justify-center items-center my-24 flex-col gap-2">
        <div className='text-lg font-bold'>
          @{username}
        </div>
        <div className='text-slate-400'>
          Create Animated art for VVT's
        </div>
        <div className='text-slate-400'>
          27,592 members117 posts€13,910/month
        </div>
        <div className="payments flex gap-3 w-[80%] mt-11">
          <div className="supporters w-1/2 bg-slate-900 rounded-lg p-10 ">
            {/* show list of all the supporters as a leaderboard */}
            <h2 className='text-2xl font-bold my-5'>Supporters</h2>
            <ul className='mx-5 text-lg'>
              <li className='my-4 flex gap-2 items-center'>
                <img width={33} src="avatar.gif" />
                <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support you bro. Lots of &hearts;"</span>
              </li>
              <li className='my-4 flex gap-2 items-center'>
                <img width={33} src="avatar.gif" />
                <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support you bro. Lots of &hearts;"</span>
              </li>
              <li className='my-4 flex gap-2 items-center'>
                <img width={33} src="avatar.gif" />
                <span>Shubham donated <span className='font-bold'>$30</span> with a message "I support you bro. Lots of &hearts;"</span>
              </li>
            </ul>
          </div>

          <div className="makePayments w-1/2 bg-slate-900 rounded-lg p-10 ">
            <h2 className='text-2xl font-bold my-5'>Make a Payment</h2>
            <div className='flex gap-2 flex-col'>
              <input type="text" placeholder="Enter Name" className="w-full rounded-lg p-3 bg-slate-800" />
              <input type="text" placeholder="Enter Message" className="w-full rounded-lg p-3 bg-slate-800" />
              <input type="text" placeholder="Enter Amount" className="w-full rounded-lg p-3 bg-slate-800" />
              <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl me-2 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-br-md text-sm px-4 py-2.5 text-center leading-5">Pay</button>
            </div>
            {/* or choose from these amounts */}
            <div className='flex gap-2 mt-5'>
              <button className='bg-slate-800 rounded-lg p-3'>Pay $5</button>
              <button className='bg-slate-800 rounded-lg p-3'>Pay $10</button>
              <button className='bg-slate-800 rounded-lg p-3'>Pay $20</button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentPage
