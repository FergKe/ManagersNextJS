import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

const EXPRESS_API_URL = process.env.EXPRESS_API_URL || "http://localhost:5000";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Forward the signin request to the Express backend
        // Note: Assuming /users/login is the standard CLA backend endpoint
        const response = await axios.post(`${EXPRESS_API_URL}/users/login`, body);

        return NextResponse.json(response.data, { status: 200 });
    } catch (error: any) {
        console.error("Signin error:", error.response?.data || error.message);
        return NextResponse.json(
            { error: error.response?.data?.message || "Failed to sign in" },
            { status: error.response?.status || 500 }
        );
    }
}
