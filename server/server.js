// server.js

import "dotenv/config"
import express from "express"
import cors from "cors"
import connectDB from "./configs/db.js"
import { clerkMiddleware } from "@clerk/express"
import clerkWebhooks from "./controllers/clerkWebhooks.js"
import userRouter from "./routes/userRoutes.js"
import hotelRouter from "./routes/hotelRoutes.js"
import connectCloudinary from "./configs/cloudinary.js"
import roomRouter from "./routes/roomRoute.js"
import bookingRouter from "./routes/bookingRoutes.js"
import { stripeWebhooks } from "./controllers/stripeWebhooks.js"

connectDB()
connectCloudinary()

const app = express()
app.use(cors())

// Webhook routes must receive the raw body before express.json() and clerkMiddleware()
app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), stripeWebhooks)
app.post("/api/clerk", express.raw({ type: "application/json" }), clerkWebhooks)

app.use(express.json())
app.use(clerkMiddleware())

app.get("/", (req, res) => res.send("API IS WORKING"))
app.use("/api/user", userRouter)
app.use("/api/hotels", hotelRouter)
app.use("/api/rooms", roomRouter)
app.use("/api/bookings", bookingRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`server is running on port ${PORT}`))