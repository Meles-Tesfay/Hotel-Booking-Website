import User from "../models/user.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
    try {
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

        const headers = {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        };

        const payload = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : JSON.stringify(req.body);
        const evt = whook.verify(payload, headers);
        const { data, type } = evt;

        const primaryEmail =
            data.email_addresses?.find((e) => e.id === data.primary_email_address_id)?.email_address ||
            data.email_addresses?.[0]?.email_address ||
            "";
        const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ").trim();
        const username = data.username || fullName || primaryEmail.split("@")[0] || data.id;

        switch (type) {
            case "user.created":
            case "user.updated": {
                await User.findByIdAndUpdate(
                    data.id,
                    {
                        $set: {
                            email: primaryEmail,
                            username,
                            image: data.image_url || "",
                        },
                        $setOnInsert: {
                            role: "user",
                            recentSearchedCities: [],
                        },
                    },
                    { upsert: true, new: true }
                );
                break;
            }
            case "user.deleted": {
                await User.findByIdAndDelete(data.id);
                break;
            }
            default:
                break;
        }

        res.json({ success: true, message: "Webhook Received" });
    } catch (error) {
        console.error("Clerk Webhook Error:", error.message);
        res.status(400).json({ success: false, message: error.message });
    }
};

export default clerkWebhooks;