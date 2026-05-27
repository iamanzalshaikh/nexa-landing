import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, budget, message } = body;

    // Basic input validation
    if (!name || !email || !company || !budget) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: name, email, company, or budget." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format." },
        { status: 400 }
      );
    }

    // Simulate backend processing (e.g. database save, email notification, CRM sync)
    console.log("Lead captured successfully in Next.js API:", {
      name,
      email,
      company,
      budget,
      message: message || "No custom message provided",
      timestamp: new Date().toISOString()
    });

    return NextResponse.json(
      {
        success: true,
        message: "Lead processed successfully.",
        lead: { name, email, company, budget }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing lead capture:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error." },
      { status: 500 }
    );
  }
}
