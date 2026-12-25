import {
  ILLUSTRATION_LABEL,
  LAST_VERIFIED,
  type TutorialGuide,
} from "./tutorials.types";

export const LOCAL_AND_WHATSAPP_TUTORIALS: TutorialGuide[] = [
  {
    number: "08",
    slug: "how-to-create-verify-google-business-profile",
    title: "How to Create and Verify a Google Business Profile",
    shortTitle: "Create & Verify Google Business Profile",
    seoTitle:
      "How to Create and Verify a Google Business Profile (Step-by-Step) | KDN Creative Solutions",
    metaDescription:
      "Get your business on Google Maps & local Search. Beginner step-by-step guide to creating and verifying your Google Business Profile.",
    focusKeyword: "how to create and verify a Google Business Profile",
    category: "Local SEO",
    pathway: "google",
    pathwayOrder: 1,
    platforms: ["Desktop", "Mobile"],
    difficulty: "Beginner",
    readTime: "7 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Claim your free listing on Google Search and Google Maps so nearby customers find your phone number, directions, and reviews first.",
    intro:
      "When someone searches 'near me' on Google, the top 3 Map Pack results win most calls and walk-ins. A verified Google Business Profile (GBP) is completely free and is the single highest-impact Local SEO asset a small business can own.",
    beforeYouStart: [
      "A Google Account (Gmail/Workspace) owned by the business—not a former employee or agency.",
      "Your exact legal/signboard business name (no keyword stuffing).",
      "Your street address (or list of service areas if you travel to customers) and local phone number.",
      "A smartphone ready to record a short 1–2 minute continuous verification video of your storefront/workspace if Google requests video verification.",
    ],
    visual: {
      variant: "gbp-create-verify",
      layout: "desktop",
      platformName: "Google Business Profile",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Visit business.google.com and click Manage now." },
        { number: 2, label: "Enter your exact Business Name and pick your Primary Category." },
        { number: 3, label: "Complete verification (Video, Phone, Email, or Postcard)." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Sign In at business.google.com & Search Your Name",
        summary:
          "Check first whether Google already shows an unclaimed listing for your shop.",
        actions: [
          "Sign into your owner Google Account and visit google.com/business (or business.google.com).",
          "Click Manage now and type your exact business name.",
          "If your business already appears, select it to claim ownership. Otherwise, click Add your business to Google.",
        ],
      },
      {
        id: "step-02",
        number: "02",
        heading: "Choose the Right Business Category & Location Type",
        summary:
          "Your primary category is one of the strongest ranking factors on Google Maps.",
        actions: [
          "Select the most specific Primary Category describing your core business (e.g., 'Dental Clinic' rather than just 'Medical Center').",
          "If customers visit your shop/office, choose Yes and enter your exact street address.",
          "If you visit customers (e.g., plumber, mobile mechanic, consultant working from home), choose No and add the cities/suburbs you serve.",
        ],
        warning:
          "Do not add extra keywords to your business name unless they are legally on your outdoor signage. Keyword stuffing can trigger suspension.",
      },
      {
        id: "step-03",
        number: "03",
        heading: "Add Contact Info, Website & WhatsApp Chat Option",
        summary:
          "Match your Name, Address, and Phone (NAP) identically to your website footer.",
        actions: [
          "Enter your active local phone number and website URL.",
          "After setup, inside Edit profile → Contact → Chat, you can add your WhatsApp Business number so local searchers can message you directly.",
          "Add accurate opening hours including special holiday hours.",
        ],
      },
      {
        id: "step-04",
        number: "04",
        heading: "Verify Your Business Profile",
        summary:
          "Your listing only goes publicly live after Google verifies you are a real business.",
        actions: [
          "Choose the verification option Google shows (most new listings require Video verification; some qualify for Phone, SMS, Email, or Postcard).",
          "For Video verification: record ONE continuous 1–2 minute clip showing (1) street sign/building exterior, (2) permanent business signboard, and (3) unlocking the door / tools / workspace inside.",
          "Do NOT film customer faces or private bank/card details. Upload and wait 2–5 business days for review.",
        ],
        tip: "Stand steady, keep lighting bright, and show business registration/utility documents only briefly if recording a home-based service business.",
      },
      {
        id: "step-05",
        number: "05",
        heading: "Upload Real Photos & Earn Your First 5 Reviews",
        summary:
          "Complete profiles with fresh photos earn significantly more calls and direction clicks.",
        actions: [
          "Upload 5–10 crisp real photos: exterior, interior, team, logo, and products/completed work.",
          "Write a helpful 500–750 character business description mentioning the areas you serve naturally.",
          "Click Ask for reviews to copy your short Google review link and send it to 3–5 happy recent clients.",
        ],
      },
    ],
    checklist: [
      "Created inside the business owner's Google Account.",
      "Exact signage name used (no fake keywords).",
      "Specific primary category and accurate hours saved.",
      "Verification submitted and status shows 'Verified'.",
      "Real photos uploaded and Google review link copied.",
    ],
    faqs: [
      {
        question: "How long does Google Business Profile verification take?",
        answer:
          "Phone/email verification is often instant. Video verification typically takes 2 to 5 business days for Google's review team to approve.",
      },
      {
        question: "Can I create a Google Business Profile without a physical shop?",
        answer:
          "Yes. Choose 'No' when asked if you have a location customers visit, hide your home address, and set up as a Service-Area Business covering the suburbs or cities you travel to.",
      },
      {
        question: "Is Google Business Profile free?",
        answer:
          "Yes, creating, verifying, and maintaining a Google Business Profile is 100% free. Only optional Google Ads cost money.",
      },
    ],
    whatsappNote: {
      heading: "Add WhatsApp chat right inside your Google Maps listing",
      text: "Once verified, connect your WhatsApp Business link under Edit profile → Contact → Chat (set it up using Guide 10) to capture instant mobile inquiries.",
    },
    linkedGuideNumbers: ["09", "10"],
  },
  {
    number: "09",
    slug: "how-to-give-access-google-business-profile",
    title: "How to Give Someone Access to Your Google Business Profile",
    shortTitle: "Give Access to Google Business Profile",
    seoTitle:
      "How to Give Someone Access to Your Google Business Profile (Safely) | KDN Creative Solutions",
    metaDescription:
      "Invite a manager, staff member, or SEO agency to your Google Business Profile without sharing your Gmail password.",
    focusKeyword: "how to give access to Google Business Profile",
    category: "Local SEO",
    pathway: "google",
    pathwayOrder: 2,
    platforms: ["Desktop", "Mobile"],
    difficulty: "Beginner",
    readTime: "4 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Grant safe Manager access to your SEO agency or team member while keeping Primary Owner control securely in your Google Account.",
    intro:
      "Never share your Gmail password just so an agency can post updates or reply to Google reviews. Google Business Profile has built-in role permissions that let you add someone as a Manager in 60 seconds—and remove them whenever needed.",
    beforeYouStart: [
      "You are signed into the Google Account listed as Owner or Primary Owner of the profile.",
      "Ask your agency or team member for the exact Gmail / Google Workspace email address they want invited.",
    ],
    visual: {
      variant: "gbp-user-access",
      layout: "desktop",
      platformName: "Google Search GBP Panel",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Click the three-dot menu (⋮) on your Google Business panel." },
        { number: 2, label: "Select Business Profile settings → People and access." },
        { number: 3, label: "Click Add, paste email, select Manager (NOT Owner) → Invite." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Open Your Profile Directly in Google Search",
        summary:
          "Google manages Business Profiles right inside Search results—no separate app needed.",
        actions: [
          "Sign into your owner Google Account on Desktop or Mobile.",
          "Search your exact business name (or type 'my business') on google.com.",
          "Your management panel appears at the top labeled 'Your business on Google'.",
        ],
      },
      {
        id: "step-02",
        number: "02",
        heading: "Navigate to People and Access",
        summary:
          "Open the permissions panel where all owners and managers are listed.",
        actions: [
          "Click the three-dot menu icon (⋮) in the top-right corner of the Business Profile panel.",
          "Click Business Profile settings.",
          "Select People and access (on some versions labeled Managers).",
        ],
      },
      {
        id: "step-03",
        number: "03",
        heading: "Invite Your Agency as a Manager (Not Owner)",
        summary:
          "Managers can do almost all day-to-day SEO work without being able to delete the listing or kick you out.",
        actions: [
          "Click the blue + Add button at the top of the list.",
          "Type your agency or staff member's exact Google email address.",
          "Under Access, select Manager (leave Owner UNSELECTED).",
          "Click Invite.",
        ],
        tip: "Managers can update business info, upload photos, publish Google Posts, and reply to reviews—everything an SEO agency needs.",
        warning:
          "Only assign 'Owner' to a trusted co-founder. Never grant Owner or Primary Owner to an external agency or contractor.",
      },
      {
        id: "step-04",
        number: "04",
        heading: "Confirm Acceptance & Know How to Remove Later",
        summary:
          "Your invited partner accepts the email link to activate access.",
        actions: [
          "Ask the invited person to check their inbox and click Accept.",
          "Their status updates from 'Pending' to 'Manager'.",
          "To remove access later: return to People and access → click their name → Remove person → Save.",
        ],
      },
    ],
    checklist: [
      "Gmail password kept private—invite sent via People and access.",
      "Role assigned as Manager (Primary Owner stays strictly with you).",
      "Agency confirmed invite email accepted.",
      "Periodic review reminder set to remove former staff/vendors.",
    ],
    faqs: [
      {
        question: "What is the difference between Owner and Manager on Google Business Profile?",
        answer:
          "Owners can add/remove other users, transfer ownership, and delete the profile. Managers can edit info, post updates, upload photos, and reply to reviews, making Manager the safe role for agencies and staff.",
      },
      {
        question: "Can I add a non-Gmail email address as a Manager?",
        answer:
          "It must be linked to a Google Account (either a @gmail.com address, a Google Workspace domain email, or a business email registered as a Google Account).",
      },
      {
        question: "How quickly can I revoke a former agency's access?",
        answer:
          "Instantly. Open People and access, select their name, click Remove person, and save. Your reviews, photos, and rankings stay 100% untouched.",
      },
    ],
    linkedGuideNumbers: ["08"],
  },
  {
    number: "10",
    slug: "how-to-set-up-whatsapp-business",
    title: "How to Set Up WhatsApp Business for Your Company",
    shortTitle: "Set Up WhatsApp Business",
    seoTitle:
      "How to Set Up WhatsApp Business for Your Company (Android & iPhone) | KDN Creative Solutions",
    metaDescription:
      "Complete beginner setup guide for WhatsApp Business: profile, business hours, catalog, greeting messages, quick replies & labels.",
    focusKeyword: "how to set up WhatsApp Business",
    category: "Messaging & Leads",
    pathway: "whatsapp",
    platforms: ["Android", "iPhone"],
    difficulty: "Beginner",
    readTime: "7 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Turn WhatsApp into a clean inquiry & follow-up machine with automated greetings, catalogs, quick replies, and lead labels.",
    intro:
      "For most small businesses, shops, and service providers, WhatsApp is where inquiries actually close. The free WhatsApp Business app gives you a verified-looking company profile, automated greeting & away replies, saved message templates, a mini product catalog, and color-coded lead labels.",
    beforeYouStart: [
      "A phone number dedicated to your business (you can use a second SIM, landline, or migrate your current number—never run the same number on both Personal and Business apps at once).",
      "Your square logo, business description, address, opening hours, email, and website link.",
      "Optional: 3–5 clear photos and prices of your top services/products for the Catalog.",
    ],
    visual: {
      variant: "wa-business-setup",
      layout: "mobile-comparison",
      platformName: "WhatsApp Business",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Open Tools (bottom bar) or Business tools in Settings." },
        { number: 2, label: "Complete Business profile (logo, hours, address, website)." },
        { number: 3, label: "Turn ON Greeting message, Away message & Quick replies." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Download WhatsApp Business & Verify Your Number",
        summary:
          "Install the official app featuring the 'B' speech-bubble logo.",
        actions: [
          "Download WhatsApp Business from Google Play (Android) or App Store (iPhone).",
          "Agree to the terms and enter your business phone number (landline numbers can verify via 'Call me').",
          "Enter the 6-digit SMS/call verification code.",
          "If migrating an existing personal number, allow the chat backup transfer before continuing.",
        ],
        platformNotes: {
          android: "Dual-SIM phones make it easy to keep personal WhatsApp on SIM 1 and WhatsApp Business on SIM 2.",
          iphone: "Use an eSIM for your business line if you want both personal WhatsApp and WhatsApp Business on one iPhone.",
        },
      },
      {
        id: "step-02",
        number: "02",
        heading: "Complete Your Professional Business Profile",
        summary:
          "A polished profile makes first-time leads trust your company immediately.",
        actions: [
          "Open Tools → Business profile (on Android, tap the 3 dots ⋮ → Business tools → Business profile; on iPhone, tap Settings/Tools → Business profile).",
          "Upload your crisp logo and enter your exact business name and primary category.",
          "Add your address (drop the Google Maps pin accurately), opening hours, business email, and website URL.",
          "Write a concise About/Description explaining what you help customers do.",
        ],
      },
      {
        id: "step-03",
        number: "03",
        heading: "Set Up Greeting Message, Away Message & Quick Replies",
        summary:
          "Reply in seconds 24/7 so warm leads never wander to a competitor.",
        actions: [
          "Greeting message: Toggle ON → select 'Everyone not in address book' → write a warm welcome asking how you can help (e.g., 'Hi! Thanks for contacting [Brand]. Reply with your requirement or city for a quick quote.').",
          "Away message: Toggle ON → Schedule 'Outside of business hours' → tell customers exactly when you'll reply.",
          "Quick replies: Add shortcuts like /price, /location, /hours, and /payment so you answer repeat questions in two taps.",
        ],
        tip: "Speed wins sales. Simply typing '/' in any chat pulls up your saved Quick Replies instantly.",
      },
      {
        id: "step-04",
        number: "04",
        heading: "Add a Catalog & Color-Coded Lead Labels",
        summary:
          "Organize inquiries visually so zero quotes get forgotten.",
        actions: [
          "Go to Tools → Catalog → Add new item to list top services or best-selling products with photos, descriptions, and optional prices.",
          "Go to Tools → Labels and create clear stages: New Lead, Quote Sent, Follow Up, Confirmed Client, Paid.",
          "Tag every incoming inquiry right after replying so you can filter all pending follow-ups in one tap each morning.",
        ],
      },
      {
        id: "step-05",
        number: "05",
        heading: "Link WhatsApp to Instagram, Facebook, Ads & Google",
        summary:
          "Multiply inquiries by placing one-tap WhatsApp entry points everywhere customers find you.",
        actions: [
          "Copy your short chat link from Tools → Short link (wa.me/...) to use on your website, email signature, and printed flyers.",
          "Connect WhatsApp to your Instagram Business Account (Guide 01).",
          "Add WhatsApp as your Facebook Page Action Button (Guide 02) and run Click-to-WhatsApp ads (Guide 07).",
          "Add your WhatsApp link inside your verified Google Business Profile (Guide 08).",
        ],
      },
    ],
    checklist: [
      "Dedicated business number verified on WhatsApp Business app.",
      "Logo, category, hours, address pin, email, and website saved.",
      "Automated Greeting message and Away message toggled ON.",
      "At least 3 Quick Replies saved (/location, /price, /hours).",
      "Catalog items added and Lead Labels set up.",
      "Short link connected to Instagram, Facebook, and Google Business Profile.",
    ],
    faqs: [
      {
        question: "Is WhatsApp Business free to use?",
        answer:
          "Yes, the WhatsApp Business mobile app is completely free for small businesses. Only optional Click-to-WhatsApp ads or high-volume WhatsApp Business API tools have costs.",
      },
      {
        question: "Can I use WhatsApp Business on a computer or with my team?",
        answer:
          "Yes. Go to Linked devices inside the app to connect WhatsApp Web/Desktop across multiple team computers without leaving your phone constantly open.",
      },
      {
        question: "Can I use a landline number for WhatsApp Business?",
        answer:
          "Yes. Enter your landline number during setup, wait for SMS to fail, then choose 'Call me' to receive the 6-digit verification code by voice call.",
      },
    ],
    linkedGuideNumbers: ["01", "02", "07", "08"],
  },
];
