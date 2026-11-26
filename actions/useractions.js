"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/Users"

export const initiate = async (amount, to_username, paymentfrom) => {
    await connectDb()
    const keyId = process.env.NEXT_PUBLIC_KEY_ID
    const keySecret = process.env.KEY_SECRET
    if (!keyId || !keySecret) {
        throw new Error("Razorpay credentials are not configured")
    }

    var instance = new Razorpay({ key_id: keyId, key_secret: keySecret })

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