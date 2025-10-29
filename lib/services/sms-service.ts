// SMS Service for OTP delivery
interface SMSProvider {
    sendOTP(phone: string, otp: string): Promise<{ success: boolean; messageId?: string; error?: string }>
    verifyOTP(sessionId: string, otp: string): Promise<{ success: boolean; error?: string }>
  }
  
  class TwilioSMSService implements SMSProvider {
    private accountSid: string
    private authToken: string
    private fromNumber: string
  
    constructor() {
      this.accountSid = process.env.TWILIO_ACCOUNT_SID!
      this.authToken = process.env.TWILIO_AUTH_TOKEN!
      this.fromNumber = process.env.TWILIO_PHONE_NUMBER!
    }
  
    async sendOTP(phone: string, otp: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
      try {
        const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${this.accountSid}/Messages.json`, {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(`${this.accountSid}:${this.authToken}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            From: this.fromNumber,
            To: phone,
            Body: `Your SastaBill verification code is: ${otp}. Valid for 10 minutes. Do not share this code.`,
          }),
        })
  
        const data = await response.json()
  
        if (response.ok) {
          return { success: true, messageId: data.sid }
        } else {
          return { success: false, error: data.message }
        }
      } catch (error) {
        return { success: false, error: "Failed to send SMS" }
      }
    }

    async verifyOTP(sessionId: string, otp: string): Promise<{ success: boolean; error?: string }> {
      // Twilio does not support OTP verification in this flow
      return { success: false, error: "OTP verification not implemented for Twilio" };
    }
  }
  
  // 2Factor SMS Service implementation
  class TwoFactorSMSService implements SMSProvider {
    private apiKey: string
    private templateName: string
  
    constructor() {
      this.apiKey = process.env.TWOFACTOR_API_KEY!
      this.templateName = process.env.TWOFACTOR_TEMPLATE_NAME || "OTP1"
    }
  
    async sendOTP(phone: string, otp: string): Promise<{ success: boolean; messageId?: string; error?: string }> {
      try {
        // 2Factor expects phone in international format (e.g., +919999999999)
        const url = `https://2factor.in/API/V1/${this.apiKey}/SMS/${encodeURIComponent(phone)}/${encodeURIComponent(otp)}/${encodeURIComponent(this.templateName)}`
        const response = await fetch(url, { method: "GET" })
        const data = await response.json()
        if (data.Status === "Success") {
          return { success: true, messageId: data.Details }
        } else {
          return { success: false, error: data.Details }
        }
      } catch (error) {
        return { success: false, error: "Failed to send SMS" }
      }
    }

    async verifyOTP(sessionId: string, otp: string): Promise<{ success: boolean; error?: string }> {
      try {
        const url = `https://2factor.in/API/V1/${this.apiKey}/SMS/VERIFY/${encodeURIComponent(sessionId)}/${encodeURIComponent(otp)}`;
        const response = await fetch(url, { method: "GET" });
        const data = await response.json();
        if (data.Status === "Success") {
          return { success: true };
        } else {
          return { success: false, error: "Invalid OTP" };
        }
      } catch (error) {
        return { success: false, error: "Failed to verify OTP" };
      }
    }
  }
  
  // curl --location 'https://2factor.in/API/V1/XXXX-XXXX-XXXX-XXXX-XXXX/SMS/+919999999999/12345/OTP1'
  // {
  //   "Status": "Success",
  //   "Details": "ab88279e-0105-415f-912e-2f24162b8cbb"
  // }
  // {
  //   "Status": "Error",
  //   "Details": "Invalid Phone Number - Length Mismatch(Expected: 10)"
  // }
  // {
  //   "Status": "Error",
  //   "Details": "Invalid OTP Code - Length Mismatch(Expected: 4-6)"
  // }
  
  // // Send OTP - Custom OTP
  // // The below endpoints are useful when you want to pass the custom generated OTP value to the end user.
  
  // // GET
  // // Send OTP ( Manual Generation )
  // // https://2factor.in/API/V1/:api_key/SMS/:phone_number/:otp_value/:otp_template_name
  // // Use this endpoint to send a custom 4-6 digit OTP value to the end user. This allows flexibility to define OTP values based on specific application requirements.
  
  // // PATH VARIABLES
  // // api_key
  // // XXXX-XXXX-XXXX-XXXX-XXXX
  
  // // APIKey value obtained from 2Factor.in
  
  // // phone_number
  // // +919999999999
  
  // // Phone number formated in the international number format ( +
  
  // // otp_value
  // // 12345
  
  // // 4-6 character OTP value to be sent to the user
  
  // // otp_template_name
  // // OTP1
  
  // // (*optional) Name of the OTP template to be sent. In absense of any value, a default OTP template would be picked up.
  
  // // store in db and verify from not verify from 2factor 
  
  // Factory to get SMS service based on environment
  export function getSMSService(): SMSProvider {
    const provider = process.env.SMS_PROVIDER || "2factor"
  
    switch (provider) {
      case "2factor":
        return new TwoFactorSMSService()
      case "twilio":
        return new TwilioSMSService()
      default:
        return new TwoFactorSMSService()
    }
  }
  