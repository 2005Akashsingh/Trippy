import axios from "axios";
import { useGoogleLogin } from "@react-oauth/google";

/**
 * Helper to fetch profile data and save to storage
 */
export const getUserProfile = async (tokenInfo) => {
    try {
        const res = await axios.get(
            `https://www.googleapis.com/oauth2/v3/userinfo`,
            {
                headers: {
                    Authorization: `Bearer ${tokenInfo?.access_token}`,
                    Accept: "application/json",
                },
            }
        );
        const userData = res.data;
        localStorage.setItem("user", JSON.stringify(userData));
        return userData;
    } catch (err) {
        console.error("Failed to fetch user profile:", err);
        throw err;
    }
};

/**
 * Custom Hook to handle the Login logic
 */
export const useGoogleAuth = (onSuccessCallback) => {
    const login = useGoogleLogin({
        onSuccess: async (codeResp) => {
            const user = await getUserProfile(codeResp);
            if (onSuccessCallback) onSuccessCallback(user);
        },
        onError: (error) => console.log("Login Failed:", error),
    });

    return { login };
};