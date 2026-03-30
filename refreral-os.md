ReferralOS at its core is:
1. User registration and login — you know this
2. A profile for employees (name, company, can refer for X roles) — that's just a MongoDB model
3. A profile for freshers (name, skills, best project link) — another MongoDB model
4. A way for freshers to request referrals — a POST request that creates a "referral request" document linking a fresher to an employee
5. Notifications when someone requests a referral — an email via Nodemailer
6. Status tracking (pending → accepted → referred → hired) — a field on the referral request model
That's literally it for V1. There's nothing there you haven't touched before. The complexity you're scared of doesn't exist in version 1 — it comes in version 3, 4, 5 after real users tell you what they need.