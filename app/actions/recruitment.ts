"use server";

export interface RecruitmentFormData {
  name: string;
  email: string;
  role: string;
  portfolioUrl?: string;
  message: string;
  honeypot?: string;
}

export interface RecruitmentResponse {
  success: boolean;
  message: string;
}

export async function submitApplication(data: RecruitmentFormData): Promise<RecruitmentResponse> {
  // Honeypot check
  if (data.honeypot) {
    return { success: true, message: "Application received!" };
  }

  // Basic validation
  if (!data.name || data.name.length < 2) {
    return { success: false, message: "Please enter your name." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (!data.role) {
    return { success: false, message: "Please select a role." };
  }

  if (!data.message || data.message.length < 10) {
    return { success: false, message: "Please tell us why you want to join (at least 10 characters)." };
  }

  // TODO: Add rate limiting with Upstash Redis

  // TODO: Save to Supabase
  // const { error } = await supabase.from("applications").insert({
  //   name: data.name,
  //   email: data.email,
  //   role: data.role,
  //   portfolio_url: data.portfolioUrl,
  //   message: data.message,
  // });

  // Mock implementation
  console.log("📝 Job application:", {
    name: data.name,
    email: data.email,
    role: data.role,
    portfolioUrl: data.portfolioUrl,
    message: data.message,
    timestamp: new Date().toISOString(),
  });

  return {
    success: true,
    message: "Application received! We'll be in touch soon.",
  };
}
