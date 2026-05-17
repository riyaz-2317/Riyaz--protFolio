# 🚀 QUICK SETUP GUIDE - EMAILJS KEYS (5 MINUTES)

## ⏱️ Time Required: 5 Minutes

---

## 📍 WHERE TO FIND YOUR 3 KEYS

### KEY #1: PUBLIC KEY
```
Website: https://www.emailjs.com/
Step 1: Login to your account
Step 2: Click "Account" (top right)
Step 3: Find "Public Key" section
Step 4: Copy the key (pk_prod_...)
```

### KEY #2: SERVICE ID
```
Website: https://www.emailjs.com/
Step 1: Go to "Email Services" 
Step 2: Click "Add New Service"
Step 3: Select "Gmail"
Step 4: Connect your Gmail (shaikriyaz2005@gmail.com)
Step 5: Click "Create Service"
Step 6: Copy Service ID (service_...)
```

### KEY #3: TEMPLATE ID
```
Website: https://www.emailjs.com/
Step 1: Go to "Email Templates"
Step 2: Click "Create New Template"
Step 3: Name: "Portfolio Contact Form"
Step 4: Subject: "New Message from {{from_name}}"
Step 5: Body: Use template from EMAIL_SETUP.md
Step 6: Save and copy Template ID (template_...)
```

---

## 📝 WHERE TO PASTE THE KEYS

### File: `portfolio/script.js`

**Find Line 18** and replace:
```javascript
// BEFORE:
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE'

// AFTER:
const EMAILJS_PUBLIC_KEY = 'pk_prod_abc123xyz...'
```

**Find Line 21** and replace:
```javascript
// BEFORE:
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID_HERE'

// AFTER:
const EMAILJS_SERVICE_ID = 'service_abc123def...'
```

**Find Line 24** and replace:
```javascript
// BEFORE:
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID_HERE'

// AFTER:
const EMAILJS_TEMPLATE_ID = 'template_xyz789ghi...'
```

---

## ✅ VERIFICATION STEPS

After pasting all 3 keys:

1. **Save** `script.js` (Ctrl+S)
2. **Refresh** portfolio website (F5)
3. **Check console** (F12) for errors
4. **Scroll to Contact** section
5. **Fill form** with test data
6. **Click Send** button
7. **Check email** in shaikriyaz2005@gmail.com

---

## 🎯 WHAT TO EXPECT

### ✅ Loading State (When Sending)
- Button shows spinner
- Text changes to "Sending..."
- Form is disabled

### ✅ Success (Email Sent)
- Green success message appears
- Form clears automatically
- Email arrives in your Gmail within 5 seconds

### ❌ Error (Something Wrong)
- Red error message appears
- Check that all 3 keys are correct
- Verify no extra spaces in keys

---

## 📋 EMAILJS TEMPLATE

Use exactly this template in EmailJS when creating Email Template:

```
Subject: New Message from {{from_name}}

Hello,

You have a new message from {{from_name}} ({{from_email}}):

{{message}}

---
Best regards,
Portfolio Contact Form
```

---

## 🔍 VERIFICATION CHECKLIST

```
Email Setup Verification:
 
[ ] Got Public Key from EmailJS Account
[ ] Got Service ID from Gmail Service
[ ] Got Template ID from Email Template
[ ] Pasted all 3 keys in script.js (lines 18, 21, 24)
[ ] Saved script.js
[ ] Refreshed portfolio page
[ ] No console errors
[ ] Contact form visible
[ ] Filled test form
[ ] Clicked Send button
[ ] Saw loading spinner
[ ] Received success message
[ ] Email arrived in Gmail ✓
```

---

## 🆘 QUICK FIXES

### Error: "EmailJS keys not configured"
→ Make sure all THREE keys are replaced (not just one)

### Error: "Failed to send email"
→ Check keys for typos or extra spaces

### Email not received
→ Check spam folder
→ Verify Gmail is connected in EmailJS

### Form not working
→ Refresh page (F5)
→ Check browser console (F12)

---

## 📊 EMAIL LIMITS

**Free Plan:**
- 200 emails/month
- No credit card needed
- Perfect for portfolio

**Pro Plan ($15/month):**
- Unlimited emails
- Advanced features
- Priority support

---

## 💡 TIPS

1. **Test first** - Send yourself a test email
2. **Check spam** - Emails might go to spam initially
3. **Keep keys safe** - Don't share your private keys
4. **One time setup** - You only do this once

---

## ✨ YOU'RE DONE!

Once all 3 keys are pasted and verified, your portfolio will have:

✅ Real-time email functionality
✅ Professional contact form
✅ Working in production
✅ No backend server needed
✅ Up to 200 emails/month

---

**Questions? Check:**
- EMAIL_SETUP.md (detailed guide)
- PORTFOLIO_FINAL_FIX.md (complete summary)
- https://www.emailjs.com/docs/ (EmailJS documentation)

**Your portfolio is almost complete! Just 5 more minutes!** 🎉
