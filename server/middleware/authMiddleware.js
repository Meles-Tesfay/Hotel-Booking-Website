import User from '../models/user.js';
import { users } from '@clerk/clerk-sdk-node';

export const protect = async (req, res, next) => {
    try {
        const authData = typeof req.auth === 'function' ? req.auth() : req.auth;
        const userId = authData?.userId;

        if (!userId) {
            return res.status(401).json({ success: false, message: "Not authenticated" });
        }

        // Check MongoDB first to avoid an external Clerk API call on every request
        let user = await User.findById(userId);

        if (!user) {
            // User not yet synced via webhook — fetch real profile data from Clerk API
            const clerkUser = await users.getUser(userId);

            const primaryEmail = clerkUser.emailAddresses?.find(
                (emailObj) => emailObj.id === clerkUser.primaryEmailAddressId
            )?.emailAddress || clerkUser.emailAddresses?.[0]?.emailAddress;

            if (!primaryEmail) {
                return res.status(400).json({ success: false, message: "User email not found in Clerk profile" });
            }

            const fullName = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ").trim();
            const userUsername = clerkUser.username || fullName || primaryEmail.split("@")[0];
            const userImage = clerkUser.imageUrl || "";

            user = await User.findByIdAndUpdate(
                userId,
                {
                    $setOnInsert: {
                        email: primaryEmail,
                        username: userUsername,
                        image: userImage,
                        role: "user",
                        recentSearchedCities: [],
                    }
                },
                { new: true, upsert: true, runValidators: true }
            );
        }

        req.user = user;
        req.auth = authData;

        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(500).json({ success: false, message: "Authentication failed" });
    }
};

export default protect;