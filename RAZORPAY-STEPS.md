# Razorpay account create & verify — Steps

Yeh website Razorpay signup ke liye use karni hai. Neeche steps follow karo.

---

## Step 1: Website deploy karo (live URL chahiye)

Razorpay ko **live website URL** chahiye. Localhost kaam nahi karega.

**Option A — Vercel (sabse aasaan)**  
1. [vercel.com](https://vercel.com) pe jao, GitHub se login karo.  
2. "Add New Project" → is folder ko connect karo (pehle `razporverify` ya `app` folder ko GitHub pe push karo).  
3. Deploy karo. Tumhe URL milega jaise: `https://razpor-xxxx.vercel.app`

**Option B — Netlify**  
1. [netlify.com](https://netlify.com) pe sign up karo.  
2. "Deploy manually" ya GitHub connect karke is project ko deploy karo.  
3. Build command: `npm run build`, Publish directory: `out` ya Next.js ke hisaab se (Vercel/Netlify Next.js auto-detect karte hain).

Deploy ke baad **apna live URL copy karke rakho** (e.g. `https://your-site.vercel.app`).

---

## Step 2: Razorpay pe account banao

1. [dashboard.razorpay.com](https://dashboard.razorpay.com) pe jao.  
2. **Sign Up** karo — same email use kar sakte ho: **abhizacksy@gmail.com**  
3. Form bharte waqt:
   - **Business/Account name:** Relay (ya jo naam tum dena chahte ho)
   - **Website URL:** wahi URL daalo jo Step 1 me deploy karke mila (e.g. `https://your-site.vercel.app`)
   - Baaki details (business type, address etc.) apne hisaab se bharo.

---

## Step 3: Verification

- Razorpay team tumhari website check karke verify karti hai.  
- Agar sab theek hai to account activate ho jata hai (sometimes 1–2 days lag sakte hain).  
- Uske baad Dashboard se **API Keys** (Test + Live) mil jayengi — future me jab SaaS me payment lagaoge tab use karoge.

---

## Summary

| Step | Kya karna hai |
|------|----------------|
| 1 | Website deploy karo (Vercel/Netlify) → live URL lo |
| 2 | Razorpay signup → Website URL me wahi link do |
| 3 | Verification wait karo → phir API keys use karna (SaaS me) |

Is project me payment wala code pehle se hai; jab Razorpay account ready ho, `.env.local` me keys daal kar payment flow test kar sakte ho.
