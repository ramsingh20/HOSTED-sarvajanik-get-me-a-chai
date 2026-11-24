"use server"

import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDb from "@/db/connectDb"
import User from "@/models/Users"

export const initiate = async (amount, to_username, paymentfrom) => {
    await connectDb()
    var instance = new Razorpay({ key_id: process.env.KEY_ID, key_secret: process.env.KEY_SECRET })

    instance.orders.create({
        amount: 50000,
        currency: "INR",
        receipt: "receipt#1",
        notes: {
            key1: "value3",
            key2: "value2"
        }
    })

    let options = {
        amount: Number.parseInt(amount),
        currency: "INR",
    }

    let x = await instance.orders.create(options)

    // create a new payment object which shows a pending payment in the database
    await Payment.create({
        oid: x.id,
        amount: amount,
        to_username: to_username,
        name: paymentfrom.name,
        message: paymentfrom.message,
    })

    return x
}