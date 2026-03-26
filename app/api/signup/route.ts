import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// Using env variable or fallback
const EXPRESS_API_URL = process.env.EXPRESS_API_URL || "http://localhost:5000";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Forward the signup request to the Express backend
        // Note: Assuming /users/register is the standard CLA backend endpoint
        const response = await axios.post(`${EXPRESS_API_URL}/users/register`, body);

        return NextResponse.json(response.data, { status: 201 });
    } catch (error: any) {
        console.error("Signup error:", error.response?.data || error.message);
        return NextResponse.json(
            { error: error.response?.data?.message || "Failed to sign up" },
            { status: error.response?.status || 500 }
        );
    }
}
