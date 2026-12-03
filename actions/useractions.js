"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/Users"

export const initiate = async (amount, to_username, paymentfrom) => {
    await connectDb()

    // fetch the secret of the user who is getting the payment
    let user = await User.findOne({ username: to_username });
    const secret = user.razorpaysecret;

    const keyId = process.env.NEXT_PUBLIC_KEY_ID
    const keySecret = process.env.KEY_SECRET
    if (!keyId || !keySecret) {
        throw new Error("Razorpay credentials are not configured")
    }

    var instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })

    const amountInRupees = Number(amount)
    if (!Number.isFinite(amountInRupees) || amountInRupees < 1) {
        throw new Error("Payment amount must be at least ₹1")
    }

    let options = {
        amount: Math.round(amountInRupees * 100),
        currency: "INR",
    }

    let x = await instance.orders.create(options)

    // create a new payment object which shows a pending payment in the database
    await Payment.create({
        oid: x.id,
        amount: amount,
        to_user: to_username,
        name: paymentfrom.name,
        message: paymentfrom.message,
    })

    return { ...x, keyId }
}

export const fetchuser = async (username) => {
    if (!username) {
        throw new Error("A username is required to fetch a user")
    }

    await connectDb()
    const user = await User.findOne({ username })
    return user ? user.toObject({ flattenObjectIds: true }) : null
}

export const fetchpayments = async (username) => {
    await connectDb()
    // find all payments sorted by descending order of amount and flatten object ids
    let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean()
    // let payment = p.toObject({ flattenObjectIds: true })
    return p
}

export const updateProfile = async (data, oldusername) => {
    await connectDb()
    let ndata = Object.fromEntries(data)

    // if the username is being updated, check if username is available
    if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })
        if (u) {
            return { error: "Username already exists" }
        }
        await User.updateOne({ email: ndata.email }, ndata)
        // Now update all the usernames in the payments table
        await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
    } else {
        await User.updateOne({ email: ndata.email }, ndata)
    }

}