import {
  ILLUSTRATION_LABEL,
  LAST_VERIFIED,
  type TutorialGuide,
} from "./tutorials.types";

export const META_TUTORIALS: TutorialGuide[] = [
  {
    number: "01",
    slug: "how-to-create-instagram-business-account",
    title: "How to Create an Instagram Business Account (Mobile & Desktop)",
    shortTitle: "Create an Instagram Business Account",
    seoTitle:
      "How to Create an Instagram Business Account (Mobile & Desktop) | KDN Creative Solutions",
    metaDescription:
      "Beginner step-by-step guide to creating or switching to an Instagram Business Account on Android, iPhone, and Desktop. Verified December 2026.",
    focusKeyword: "how to create an Instagram business account",
    category: "Social Media Setup",
    pathway: "meta",
    pathwayOrder: 1,
    platforms: ["Android", "iPhone", "Desktop"],
    difficulty: "Beginner",
    readTime: "6 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Set up a free Instagram Professional (Business) account to unlock analytics, contact buttons, ads, and WhatsApp lead links.",
    intro:
      "A personal Instagram profile hides your analytics, contact buttons, and advertising tools. Switching to a free Instagram Business Account takes under 5 minutes and lets customers call, email, or WhatsApp you directly from your bio—while keeping full ownership in your own hands.",
    beforeYouStart: [
      "Your business name, logo (square 1080×1080 px works best), and a 150-character bio.",
      "A dedicated business email address and phone number (avoid using a personal number if you have a work line).",
      "The latest Instagram app installed on Android or iPhone, or a desktop browser signed into instagram.com.",
      "Optional: decide your primary business category (e.g., Salon, Restaurant, Digital Marketing Agency, Retail Store).",
    ],
    visual: {
      variant: "ig-switch-professional",
      layout: "mobile-comparison",
      platformName: "Instagram",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Tap the menu icon (≡) on your profile screen." },
        { number: 2, label: "Scroll to For professionals → Account type and tools." },
        { number: 3, label: "Tap Switch to professional account and choose Business." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Sign Up or Log Into Your Business Instagram Account",
        summary:
          "Start with a fresh email/username for your brand so personal posts never mix with company content.",
        actions: [
          "Download Instagram from Google Play (Android) or the App Store (iPhone), or visit instagram.com on Desktop.",
          "Tap Create new account and enter your business email address.",
          "Create a strong password and store it in a password manager (never send it on WhatsApp).",
          "Pick a clean username (@yourbusinessname) without random numbers or extra underscores.",
        ],
        platformNotes: {
          android: "If you already have a personal account, long-press your profile photo at the bottom right → Add Instagram account.",
          iphone: "Tap your profile picture at the bottom right, then tap your username at the top → Add Instagram account.",
          desktop: "Use an incognito window or log out of your personal profile before signing up at instagram.com/accounts/emailsignup/.",
        },
      },
      {
        id: "step-02",
        number: "02",
        heading: "Open Settings & Switch to a Professional Account",
        summary:
          "Convert the standard account into a Professional Account in two quick taps.",
        actions: [
          "Go to your profile page by tapping your profile picture in the bottom-right corner.",
          "Tap the three-line menu icon (≡) in the top-right corner to open Settings and activity.",
          "Scroll to For professionals and select Account type and tools.",
          "Tap Switch to professional account and read the short overview.",
        ],
        platformNotes: {
          desktop: "Click More (≡) in the bottom-left sidebar → Settings → Account type and tools → Switch to professional account.",
        },
        tip: "Switching is 100% free and you can switch back anytime—no followers or posts are lost.",
      },
      {
        id: "step-03",
        number: "03",
        heading: "Choose Your Business Category & Account Type",
        summary:
          "Select the category that best describes what you sell, then confirm Business (not Creator).",
        actions: [
          "Search and pick your closest category (e.g., Clothing Store, Dentist, Real Estate, Cafe).",
          "Toggle Display on profile ON if you want customers to immediately understand what you do.",
          "When asked 'Are you a business?', select Business (recommended for shops, brands, and service providers).",
          "Avoid selecting Creator unless you are a solo influencer or public figure.",
        ],
      },
      {
        id: "step-04",
        number: "04",
        heading: "Add Business Contact Details & Profile Essentials",
        summary:
          "Make it effortless for visitors to contact, find, or trust your business within 3 seconds.",
        actions: [
          "Enter your business email, phone number, and street address (if you have a walk-in location).",
          "Upload a clear, high-contrast logo or founder portrait as your profile photo.",
          "Write a concise bio answering: Who you help + What you offer + Location + Action (e.g., 'Message us on WhatsApp').",
          "Add your website link or booking link under Edit profile → Links.",
        ],
        warning:
          "Never set a Business Account to Private. Private accounts cannot run ads, show contact buttons, or appear to new local customers.",
      },
      {
        id: "step-05",
        number: "05",
        heading: "Turn On Two-Factor Authentication (2FA)",
        summary:
          "Protect your business handle from hijacking before linking any ad budget or agency.",
        actions: [
          "Open Menu (≡) → Accounts Center → Password and security → Two-factor authentication.",
          "Select your Instagram business profile.",
          "Choose Authentication app (Google Authenticator or Authy is safer than SMS alone).",
          "Save your backup recovery codes somewhere safe offline.",
        ],
      },
    ],
    checklist: [
      "Profile photo shows a crisp, centered business logo.",
      "Account type displays Business (Public, not Private).",
      "Category label is visible under your display name.",
      "Email, phone, and website link are tested and clickable.",
      "Two-factor authentication (2FA) is enabled in Accounts Center.",
    ],
    faqs: [
      {
        question: "Is an Instagram Business Account free?",
        answer:
          "Yes. Creating and using an Instagram Business Account is completely free. You only pay if you choose to run paid advertisements or boost posts.",
      },
      {
        question: "Should a small business choose Creator or Business?",
        answer:
          "Choose Business if you sell products, run a shop, or offer local or online services. Business accounts get full contact buttons, address fields, shop integrations, and smoother Meta Business Portfolio setup.",
      },
      {
        question: "Can I create an Instagram Business Account from my computer?",
        answer:
          "Yes. Sign in at instagram.com, click More (bottom-left) → Settings → Account type and tools → Switch to professional account, then choose Business.",
      },
      {
        question: "Will I lose my posts or followers when I switch?",
        answer:
          "No. All existing posts, Reels, messages, and followers remain untouched when switching to a Business Account.",
      },
    ],
    whatsappNote: {
      heading: "Capture leads straight from your Instagram bio",
      text: "Once your Business Account is live, link a WhatsApp Business number under Edit profile → Contact options so visitors can start a chat in one tap.",
    },
    linkedGuideNumbers: ["02", "10"],
  },
  {
    number: "02",
    slug: "how-to-create-facebook-business-page",
    title: "How to Create a Facebook Business Page (Beginner's Guide)",
    shortTitle: "Create a Facebook Business Page",
    seoTitle:
      "How to Create a Facebook Business Page (Beginner's Guide) | KDN Creative Solutions",
    metaDescription:
      "Learn how to create a Facebook Business Page properly without turning your personal profile into a business. Includes checklist & FAQs.",
    focusKeyword: "how to create a Facebook business page",
    category: "Social Media Setup",
    pathway: "meta",
    pathwayOrder: 2,
    platforms: ["Desktop", "Android", "iPhone"],
    difficulty: "Beginner",
    readTime: "6 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Build an official Facebook Business Page connected to your personal login so you can collect reviews, post updates, and run Meta Ads.",
    intro:
      "Many beginners mistakenly create a second personal Facebook profile for their business—which violates Meta rules and risks account suspension. Instead, create an official Facebook Business Page from your real personal profile. Your personal profile stays private, and customers only see your business Page.",
    beforeYouStart: [
      "Your real personal Facebook account (it acts as the hidden Admin—customers never see your personal name or friends).",
      "Official business name, up to 3 relevant categories, and a short 2–3 sentence description.",
      "Square logo (1080×1080 px) and a clean horizontal cover banner (1640×624 px recommended).",
      "Business phone number, email, website URL, and opening hours.",
    ],
    visual: {
      variant: "fb-create-page",
      layout: "desktop",
      platformName: "Facebook",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Click Pages in the left navigation bar on Facebook." },
        { number: 2, label: "Click the blue Create new Page button." },
        { number: 3, label: "Fill in Page name, Category, and Bio, then click Create Page." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Open the Pages Menu Inside Your Personal Facebook",
        summary:
          "Pages must be created while signed into a real personal Facebook account.",
        actions: [
          "Log into facebook.com on Desktop (recommended for cleaner layout) or open the Facebook mobile app.",
          "On Desktop, click Pages in the left sidebar (or click the 9-dot Menu icon → Page).",
          "On Mobile, tap the Menu icon (≡) → Pages → Create.",
        ],
        tip: "Don't worry—your personal timeline, photos, and friends list will NOT be visible to anyone who visits your Business Page.",
      },
      {
        id: "step-02",
        number: "02",
        heading: "Enter Your Page Name, Category & Bio",
        summary:
          "Match your official business name exactly to improve trust and Google/Facebook search visibility.",
        actions: [
          "Type your exact business name in Page name (avoid stuffing extra keywords or ALL CAPS).",
          "Add a primary Category (e.g., Digital Marketing Agency, Bakery, Plumber, Fitness Studio).",
          "Write a clear Bio (under 255 characters) stating what you offer and the city/area you serve.",
          "Click Create Page and wait a few seconds for Facebook to generate the Page.",
        ],
      },
      {
        id: "step-03",
        number: "03",
        heading: "Add Contact Details, Hours & Location",
        summary:
          "Keep your Name, Address, and Phone (NAP) identical to your website and Google Business Profile.",
        actions: [
          "Enter your website URL, business phone number, and company email.",
          "Add your physical street address if customers visit you (or hide the street address for online-only brands).",
          "Set accurate opening hours so customers know when to call or visit.",
        ],
      },
      {
        id: "step-04",
        number: "04",
        heading: "Upload Profile Photo, Cover Banner & Action Button",
        summary:
          "Brand your Page immediately so visitors recognize you as established and trustworthy.",
        actions: [
          "Upload your square logo as the profile picture (keep key text centered because Facebook crops it into a circle).",
          "Upload a clean horizontal cover banner highlighting your core service or contact detail.",
          "Click Add Action Button and choose Call now, Send WhatsApp message, Contact us, or Book now.",
        ],
        tip: "WhatsApp is one of the highest-converting action buttons for local shops and service businesses.",
      },
      {
        id: "step-05",
        number: "05",
        heading: "Publish Your First Welcome Post & Claim a Username",
        summary:
          "An active Page with a custom @username looks credible before you invite friends or run ads.",
        actions: [
          "Go to Page Settings → General Page settings → Username and claim a clean handle (facebook.com/yourbusiness).",
          "Publish 1–2 starter posts introducing your business, core services, and how to book or inquire.",
          "Optional: click Invite friends only after your logo, bio, and first posts look complete.",
        ],
      },
    ],
    checklist: [
      "Official Business Page created (not a duplicate personal profile).",
      "Page name, address, phone, and hours match your website.",
      "Crisp logo and horizontal cover photo uploaded.",
      "Primary action button (e.g., WhatsApp or Call now) configured.",
      "Custom @username claimed and at least 1 intro post published.",
    ],
    faqs: [
      {
        question: "Can customers see my personal Facebook profile if I create a Page?",
        answer:
          "No. Your personal profile is strictly an internal administrator login. Visitors only see your business Page name, logo, posts, and contact details.",
      },
      {
        question: "Do I need a Facebook Business Page to run Instagram ads?",
        answer:
          "Having a Facebook Business Page strongly simplifies connecting Instagram, Meta Business Portfolio, lead forms, and full Ads Manager features. We always recommend creating one first.",
      },
      {
        question: "Why won't Facebook let me create a custom username yet?",
        answer:
          "Brand-new Pages sometimes need a few posts and 24–72 hours of account activity before Facebook unlocks the custom @username option.",
      },
    ],
    whatsappNote: {
      heading: "Add a WhatsApp button to your Facebook Page",
      text: "Connect your WhatsApp Business number directly as the Page's primary Action Button so mobile visitors message you without filling out a form.",
    },
    linkedGuideNumbers: ["01", "04", "10"],
  },
  {
    number: "03",
    slug: "how-to-create-meta-business-portfolio",
    title: "How to Create a Meta Business Portfolio (Business Manager)",
    shortTitle: "Create a Meta Business Portfolio",
    seoTitle:
      "How to Create a Meta Business Portfolio (Business Manager) | KDN Creative Solutions",
    metaDescription:
      "Step-by-step guide to creating a Meta Business Portfolio (formerly Business Manager) to own your Page, Instagram, and Ads securely.",
    focusKeyword: "how to create a Meta Business Portfolio",
    category: "Meta Business & Security",
    pathway: "meta",
    pathwayOrder: 4,
    platforms: ["Desktop"],
    difficulty: "Beginner–Intermediate",
    readTime: "7 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Create your central Meta vault to keep full legal ownership of your Facebook Page, Instagram profile, Ad Account, and agency permissions.",
    intro:
      "Meta Business Portfolio (formerly called Facebook Business Manager) is the master control room for your business assets. Think of it like a bank vault that holds your Facebook Page, Instagram account, Ad Account, and Pixel—so you can grant or revoke access for staff and agencies in one click without ever sharing passwords.",
    beforeYouStart: [
      "A desktop or laptop computer (Meta Business Settings is much easier on a wide screen).",
      "Your personal Facebook login (must be an Admin of your Business Page).",
      "Your official legal business name and a working company email address for verification.",
      "Your Facebook Page and Instagram account already created (Guides 01–04).",
    ],
    visual: {
      variant: "meta-portfolio-setup",
      layout: "desktop",
      platformName: "Meta Business Suite",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Go to business.facebook.com and open the portfolio selector." },
        { number: 2, label: "Click Create a business portfolio." },
        { number: 3, label: "Enter your legal business name, full name, and business email." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Visit business.facebook.com & Start Creation",
        summary:
          "Use your real personal Facebook account—never a shared office login.",
        actions: [
          "Open a desktop browser and go to business.facebook.com.",
          "Log in using your personal Facebook credentials.",
          "Click the portfolio dropdown in the top-left corner and choose Create a business portfolio (or visit business.facebook.com/overview → Create account).",
        ],
        warning:
          "You can only own a limited number of Business Portfolios per personal profile (typically up to 2). Create ONE master portfolio for your brand and reuse it.",
      },
      {
        id: "step-02",
        number: "02",
        heading: "Enter Business Name & Verify Your Business Email",
        summary:
          "Meta uses this email to send security alerts, invoices, and agency requests.",
        actions: [
          "Enter your official Business Name (matching your legal registration or website).",
          "Confirm your full legal name and enter your business email address.",
          "Click Submit/Create, then immediately open your email inbox and click Confirm now in Meta's verification email.",
        ],
      },
      {
        id: "step-03",
        number: "03",
        heading: "Add Your Facebook Business Page & Instagram Account",
        summary:
          "Bring your social assets inside the vault so YOU legally own them.",
        actions: [
          "Inside Business Settings (gear icon), go to Accounts → Pages → Add → Add a Page.",
          "Search for your Facebook Business Page name and confirm (since you are already Admin, approval is instant).",
          "Next, go to Accounts → Instagram accounts → Add → Connect your Instagram account and log in once.",
        ],
        tip: "Never let an agency create your Business Portfolio under their account. Always create it yourself first, then add them as a Partner (Guide 05).",
      },
      {
        id: "step-04",
        number: "04",
        heading: "Fill In Business Info & Add a Backup Admin",
        summary:
          "Adding a trusted co-owner prevents permanent lockout if your personal account is ever restricted.",
        actions: [
          "Go to Business Settings → Business info and complete your legal address, phone number, website, and tax ID (GST/ABN if applicable).",
          "Go to Users → People → Invite people and add a second trusted owner (co-founder or family member) with Full Control.",
          "Under Security Center, set Two-factor authentication requirement to 'Everyone'.",
        ],
      },
    ],
    checklist: [
      "Master Meta Business Portfolio created under your own login.",
      "Business email verified via confirmation link.",
      "Facebook Page added under Accounts → Pages.",
      "Instagram Business Account added under Accounts → Instagram accounts.",
      "Complete business info saved and 2FA enforced in Security Center.",
    ],
    faqs: [
      {
        question: "What is the difference between Meta Business Suite and Business Portfolio?",
        answer:
          "Meta Business Suite is the everyday dashboard for posting content and replying to messages. Meta Business Portfolio (Business Settings) is the ownership and security layer where Pages, Ad Accounts, payment methods, and agency permissions live.",
      },
      {
        question: "Is Meta Business Manager renamed to Business Portfolio?",
        answer:
          "Yes. Meta rebranded 'Business Manager' accounts to 'Business Portfolios'. Both terms refer to the same central asset manager at business.facebook.com.",
      },
      {
        question: "Should I verify my business with documents inside Security Center?",
        answer:
          "Business Verification is optional for simple ads, though recommended later if you want higher ad limits, WhatsApp Business API approval, or stronger protection against impersonators.",
      },
    ],
    linkedGuideNumbers: ["04", "05"],
  },
  {
    number: "04",
    slug: "how-to-connect-facebook-and-instagram",
    title: "How to Connect Facebook and Instagram Accounts",
    shortTitle: "Connect Facebook & Instagram",
    seoTitle:
      "How to Connect Facebook and Instagram Accounts (2026 Guide) | KDN Creative Solutions",
    metaDescription:
      "Connect your Instagram Business Account to your Facebook Business Page in 3 minutes so posts, DMs, and ads sync seamlessly.",
    focusKeyword: "how to connect Facebook and Instagram",
    category: "Social Media Setup",
    pathway: "meta",
    pathwayOrder: 3,
    platforms: ["Desktop", "Mobile"],
    difficulty: "Beginner",
    readTime: "4 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Link your Facebook Page and Instagram Business profile so comments, DMs, scheduling, and ad placements work together in one inbox.",
    intro:
      "Connecting your Facebook Business Page and Instagram Business Account unlocks one unified inbox for messages and comments, automatic cross-posting, and full ad placement control across both platforms. Follow these exact steps once Guides 01 and 02 are done.",
    beforeYouStart: [
      "Your Instagram account is switched to a Business Account (Guide 01).",
      "Your Facebook Business Page is published and you have Full Control / Admin access (Guide 02).",
      "Keep both logins ready—Meta may ask for a quick 2FA code to confirm ownership.",
    ],
    visual: {
      variant: "meta-connect-ig-fb",
      layout: "desktop",
      platformName: "Facebook Page Settings",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Open your Facebook Page → Settings → Linked accounts." },
        { number: 2, label: "Select Instagram and click Connect account." },
        { number: 3, label: "Allow inbox messages toggle and sign into Instagram to confirm." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Switch Into Your Facebook Business Page Profile",
        summary:
          "On Facebook, settings for linked accounts only appear when acting as your Page.",
        actions: [
          "Open facebook.com (Desktop recommended) and click your profile picture in the top-right corner.",
          "Select See all profiles and switch into your Business Page.",
          "Click Settings & privacy → Settings in the left or top-right menu.",
        ],
      },
      {
        id: "step-02",
        number: "02",
        heading: "Open Linked Accounts & Select Instagram",
        summary:
          "Find the official Instagram connection bridge inside Page settings.",
        actions: [
          "In the left Settings column, click Linked accounts (sometimes labeled Permissions → Linked accounts).",
          "Click Instagram in the list, then click the blue Connect account button.",
          "Click Connect again and review the message inbox sync toggle.",
        ],
        tip: "Keep 'Allow access to Instagram messages in Inbox' turned ON so your team can reply to both Facebook and Instagram DMs inside Meta Business Suite.",
      },
      {
        id: "step-03",
        number: "03",
        heading: "Sign In to Confirm & Verify the Connection",
        summary:
          "Authorize the link once—no passwords are shared with anyone else.",
        actions: [
          "In the popup window, enter your Instagram Business username and password (plus your 2FA code if prompted).",
          "Wait for the 'Instagram Connected' confirmation screen and click Done.",
          "Refresh the page to confirm your @handle is listed under Linked accounts.",
        ],
        warning:
          "If you see an error saying the Instagram account is already connected to another Page or Business Portfolio, disconnect it from that old Page first.",
      },
      {
        id: "step-04",
        number: "04",
        heading: "Double-Check From the Instagram Side (Optional)",
        summary:
          "Verify both apps agree on the link before creating your Meta Business Portfolio.",
        actions: [
          "Open the Instagram app → Profile → Edit profile.",
          "Under Public business information → Page, confirm your exact Facebook Business Page name is listed.",
        ],
      },
    ],
    checklist: [
      "Facebook Page shows your @instagram handle under Linked accounts.",
      "Instagram Edit profile lists the matching Facebook Business Page.",
      "Unified Inbox message toggle is turned ON.",
      "No duplicate/old Page connections are blocking access.",
    ],
    faqs: [
      {
        question: "Will connecting Facebook and Instagram force every post to auto-share?",
        answer:
          "No. Auto-sharing is optional and can be toggled on or off for posts, Stories, and Reels inside Accounts Center → Sharing across profiles.",
      },
      {
        question: "Why can't I find my Facebook Page when linking from Instagram?",
        answer:
          "Make sure your personal Facebook login is an Admin with Full Control of that Page and that both apps are updated. Doing the connection from Desktop inside Facebook Page Settings usually fixes mobile glitches.",
      },
      {
        question: "What should I do after connecting Facebook and Instagram?",
        answer:
          "Move directly to Guide 03 to place both connected accounts inside your Meta Business Portfolio for proper security and agency access.",
      },
    ],
    linkedGuideNumbers: ["02", "03"],
  },
  {
    number: "05",
    slug: "give-agency-access-facebook-instagram-meta-ads",
    title:
      "How to Give Your Digital Marketing Agency Access to Facebook, Instagram & Meta Ads",
    shortTitle: "Give Agency Access to Meta Assets",
    seoTitle:
      "How to Give a Digital Marketing Agency Access to Facebook, Instagram & Meta Ads | KDN Creative Solutions",
    metaDescription:
      "Share Facebook Page, Instagram, and Meta Ads access with your marketing agency safely using Partner ID—zero passwords shared.",
    focusKeyword: "give agency access to Facebook and Meta Ads",
    category: "Meta Business & Security",
    pathway: "meta",
    pathwayOrder: 5,
    platforms: ["Desktop"],
    difficulty: "Beginner–Intermediate",
    readTime: "6 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Assign safe, revocable Partner access to your agency in 5 minutes—without giving away ownership or sharing personal passwords.",
    intro:
      "You should NEVER send your personal Facebook or Instagram password to an agency or freelancer. Using Meta Business Portfolio Partner Access, your agency works inside your accounts with their own logins while you stay the sole legal owner—and you can remove them in one click whenever a contract ends.",
    beforeYouStart: [
      "Your Meta Business Portfolio is created with your Page and Instagram added (Guide 03).",
      "Ask your agency for their 15–16 digit Meta Business Portfolio ID (Partner ID).",
      "Optional: create your Meta Ads Account first (Guide 06) so you can assign it in the exact same step.",
    ],
    visual: {
      variant: "meta-partner-access",
      layout: "desktop",
      platformName: "Meta Business Settings",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Go to Business Settings → Users → Partners → Add." },
        { number: 2, label: "Paste your agency's Partner Business ID and click Next." },
        { number: 3, label: "Toggle ON Page, Instagram, and Ad Account permissions → Save changes." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Get Your Agency's Meta Business Portfolio ID",
        summary:
          "Legitimate agencies always use Partner IDs—never personal email passwords.",
        actions: [
          "Request the agency's numeric Business Portfolio ID (example format: 123456789012345).",
          "Double-check the digits directly inside an official email or onboarding message from the agency.",
        ],
        warning:
          "If someone asks for your personal Facebook password, 2FA code, or asks to transfer ownership of your Page, STOP—that is unsafe.",
      },
      {
        id: "step-02",
        number: "02",
        heading: "Add the Agency Under Users → Partners",
        summary:
          "Partners keep your agency's team separate from your internal staff.",
        actions: [
          "Open business.facebook.com/settings on Desktop.",
          "In the left sidebar, click Users → Partners.",
          "Click the blue Add button → Give a partner access to your assets.",
          "Paste the agency's Business ID and click Next.",
        ],
      },
      {
        id: "step-03",
        number: "03",
        heading: "Assign Only the Assets & Permissions They Need",
        summary:
          "Use the least-privilege rule: give campaign permissions without handing over portfolio ownership.",
        actions: [
          "Click Pages → select your Business Page → toggle ON Content, Messages, Community Activity, Ads, and Insights (leave Full Control OFF unless specifically required).",
          "Click Instagram accounts → select your @handle → toggle ON Content, Messages, Ads, and Insights.",
          "Click Ad accounts → select your Ads Account → toggle ON Manage campaigns and View performance.",
          "If you have a Meta Pixel / Dataset, select Datasets & pixels → assign access for conversion tracking.",
        ],
        tip: "Never grant 'Full control → Manage business portfolio' to an outside agency. You stay the owner; they stay your partner.",
      },
      {
        id: "step-04",
        number: "04",
        heading: "Save Changes & Confirm With Your Agency",
        summary:
          "Your agency receives an immediate notification and can assign their internal specialists.",
        actions: [
          "Click Save changes and confirm each asset shows up under the partner's row.",
          "Send a quick message letting your agency know Partner Access is active.",
          "When a project ends later, return to Users → Partners → select the agency → click Remove.",
        ],
      },
    ],
    checklist: [
      "Agency added via Users → Partners (not shared password).",
      "Facebook Page assigned with Content, Messages, Ads & Insights.",
      "Instagram Business Account assigned.",
      "Ad Account & Pixel/Dataset assigned (once created in Guide 06).",
      "Portfolio Full Control kept exclusively with you/your co-founder.",
    ],
    faqs: [
      {
        question: "Can an agency steal my Facebook Page if I give Partner access?",
        answer:
          "No, as long as you keep Portfolio Full Control exclusively with yourself and only assign operational toggles (Content, Ads, Messages, Insights) to the Partner.",
      },
      {
        question: "Can my agency add my payment card if I grant Partner access?",
        answer:
          "No—and you should always add your own card under your Business Portfolio's Billing & Payments (Guide 06) so ad spend bills transparently to your business.",
      },
      {
        question: "How do I remove an agency later?",
        answer:
          "Open business.facebook.com/settings → Users → Partners → click the agency name → click Remove. Their access ends instantly while all your posts, ads data, and followers remain yours.",
      },
    ],
    linkedGuideNumbers: ["03", "06"],
  },
  {
    number: "06",
    slug: "how-to-create-meta-ads-account-payment-method",
    title: "How to Create a Meta Ads Account and Add a Payment Method",
    shortTitle: "Create Meta Ads Account & Payment",
    seoTitle:
      "How to Create a Meta Ads Account and Add a Payment Method | KDN Creative Solutions",
    metaDescription:
      "Set up your Meta Ads Account with the correct currency, time zone, GST/tax info, and card or UPI payment method cleanly.",
    focusKeyword: "how to create a Meta Ads account",
    category: "Paid Advertising",
    pathway: "meta",
    pathwayOrder: 6,
    platforms: ["Desktop"],
    difficulty: "Beginner–Intermediate",
    readTime: "6 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Create your official Ad Account inside your Business Portfolio with locked-in currency/time zone and clean billing setup.",
    intro:
      "Before launching any Facebook or Instagram ad, create a dedicated Meta Ads Account inside your Business Portfolio. Setting the currency and time zone right the first time is critical—Meta locks both permanently once created.",
    beforeYouStart: [
      "Access to your Meta Business Portfolio with Full Control (Guide 03).",
      "A business debit/credit card enabled for online & international/recurring payments (or UPI/NetBanking where supported).",
      "Your business billing address and tax ID (e.g., GSTIN in India or ABN in Australia) if you want tax-compliant invoices.",
    ],
    visual: {
      variant: "meta-ads-billing",
      layout: "desktop",
      platformName: "Meta Billing & Payments",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "In Business Settings, open Accounts → Ad accounts → Add." },
        { number: 2, label: "Choose Create a new ad account and verify Currency & Time Zone." },
        { number: 3, label: "Open Billing & payments → Add payment method." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Create a New Ad Account Inside Business Settings",
        summary:
          "Always create your ad account inside your Business Portfolio rather than using your personal ad account.",
        actions: [
          "Open business.facebook.com/settings → Accounts → Ad accounts.",
          "Click the blue Add button → select Create a new ad account.",
          "Name it clearly (e.g., 'YourBrand - Main Ad Account').",
        ],
      },
      {
        id: "step-02",
        number: "02",
        heading: "Lock In Time Zone & Currency Carefully",
        summary:
          "Double-check these two fields—you CANNOT edit them after clicking Next.",
        actions: [
          "Set Time zone to the region where your customers live (e.g., Asia/Kolkata for India or Australia/Sydney for ACT/NSW).",
          "Set Currency to the currency on your business bank card (e.g., INR or AUD).",
          "Choose 'My business' as the owner, accept terms, and click Create.",
        ],
        warning:
          "If you pick the wrong currency (like USD instead of INR/AUD), you must create a brand-new ad account later to fix billing.",
      },
      {
        id: "step-03",
        number: "03",
        heading: "Assign Yourself & Your Agency to the Ad Account",
        summary:
          "Grant yourself Full Control before adding payment details.",
        actions: [
          "In the popup after creation, select your name → toggle ON Full control (Manage ad account) → Assign.",
          "If you already added your agency in Guide 05, open Partners → select the agency → assign this new Ad Account with Manage campaigns permission.",
        ],
      },
      {
        id: "step-04",
        number: "04",
        heading: "Add Your Payment Method & Tax Details",
        summary:
          "Configure reliable billing so campaigns never pause mid-week.",
        actions: [
          "Click Open in Ads Manager → open the Billing & payments menu (or go to Payment settings).",
          "Click Add payment method → select your country, currency, and card/UPI option.",
          "Enter your business address and GSTIN/ABN (if applicable) under Business info for clean monthly receipts.",
          "Complete the small OTP verification charge required by your bank.",
        ],
        tip: "In India, if a card fails Meta's mandate check, enable international/e-commerce transactions in your bank app or switch to prepaid UPI/Paytm wallet funds inside Billing.",
      },
    ],
    checklist: [
      "Ad Account created inside Meta Business Portfolio (not personal).",
      "Time zone and billing currency verified before creation.",
      "Your user assigned Full Control; agency assigned Manage campaigns.",
      "Primary payment method verified with zero unpaid balance alerts.",
      "Business billing address and tax ID saved for accounting receipts.",
    ],
    faqs: [
      {
        question: "Does Meta charge me right away when I add a card?",
        answer:
          "No. Adding a card only places a small temporary verification check (often refunded automatically). You are only billed once your active ads actually spend budget.",
      },
      {
        question: "Can I pay for Meta Ads with UPI in India?",
        answer:
          "Yes, most Indian INR ad accounts support prepaid funds via UPI, NetBanking, or Paytm alongside eligible debit/credit cards.",
      },
      {
        question: "Should I set an account spending limit?",
        answer:
          "Yes—if you are a beginner, setting an optional Account spending limit under Payment settings acts as a helpful safety cap while you learn.",
      },
    ],
    linkedGuideNumbers: ["05", "07"],
  },
  {
    number: "07",
    slug: "create-first-facebook-instagram-ad",
    title: "How to Create Your First Facebook and Instagram Advertisement",
    shortTitle: "Create Your First Facebook & IG Ad",
    seoTitle:
      "How to Create Your First Facebook and Instagram Advertisement | KDN Creative Solutions",
    metaDescription:
      "Launch your first real Facebook & Instagram ad in Meta Ads Manager—choosing objectives, audience, budget, and creative properly.",
    focusKeyword: "how to create your first Facebook and Instagram ad",
    category: "Paid Advertising",
    pathway: "meta",
    pathwayOrder: 7,
    platforms: ["Desktop"],
    difficulty: "Beginner–Intermediate",
    readTime: "8 min read",
    lastVerified: LAST_VERIFIED,
    summary:
      "Skip the limited Boost button and launch a measurable, goal-driven Facebook & Instagram campaign inside Meta Ads Manager.",
    intro:
      "The Boost Post button on Instagram is fast, but it gives you weak targeting and limited lead tracking. Launching inside Meta Ads Manager takes just 10 minutes more and puts every rupee or dollar toward real inquiries, WhatsApp chats, or website bookings.",
    beforeYouStart: [
      "Connected Facebook Page & Instagram Business Account (Guide 04).",
      "Active Meta Ads Account with a working payment method (Guide 06).",
      "One clear offer (e.g., free quote, seasonal discount, consultation) and 1–2 crisp images or short vertical videos (9:16 for Reels/Stories, 4:5 for Feed).",
    ],
    visual: {
      variant: "meta-first-ad",
      layout: "desktop",
      platformName: "Meta Ads Manager",
      caption: ILLUSTRATION_LABEL,
      annotations: [
        { number: 1, label: "Click the green + Create button inside Ads Manager." },
        { number: 2, label: "Pick one clear Campaign Objective (e.g., Leads or Engagement)." },
        { number: 3, label: "Set daily budget, location radius, and review placements → Publish." },
      ],
    },
    steps: [
      {
        id: "step-01",
        number: "01",
        heading: "Open Meta Ads Manager & Choose Your Objective",
        summary:
          "Tell Meta exactly what result matters to your business—never pick Awareness if you want inquiries.",
        actions: [
          "Go to adsmanager.facebook.com and confirm your Business Ad Account is selected in the top-left dropdown.",
          "Click the green + Create button.",
          "Pick Leads (for instant forms, calls, or WhatsApp inquiries) or Engagement → Messaging apps (for direct WhatsApp/IG DM chats) or Sales (if you have an e-commerce store with Pixel).",
          "Name your campaign clearly: e.g., '[Offer] - [City] - [Month]'.",
        ],
      },
      {
        id: "step-02",
        number: "02",
        heading: "Set Your Conversion Location & Daily Budget",
        summary:
          "Start small while testing which message brings the best quality leads.",
        actions: [
          "At the Ad Set level, pick your conversion destination (e.g., Messaging apps → WhatsApp, Instant Forms, or Website).",
          "Select your Facebook Page and verify your connected WhatsApp Business number (if using Messaging).",
          "Set a comfortable Daily Budget you can test steadily for at least 7 days without panicking.",
        ],
        tip: "Avoid changing budgets drastically every day—give Meta's algorithm 5–7 days to learn who responds best.",
      },
      {
        id: "step-03",
        number: "03",
        heading: "Target Your Real Service Location & Audience",
        summary:
          "Local businesses waste budget when they forget to narrow locations.",
        actions: [
          "Under Locations, change the default country to your specific city, suburb, or pin radius (e.g., 10–15 km around your shop).",
          "Pick 'People living in this location' when available (avoid tourists if you only serve residents).",
          "Set your realistic customer age range and language; leave broad interests open so modern Advantage+ delivery can optimize cleanly.",
        ],
      },
      {
        id: "step-04",
        number: "04",
        heading: "Upload Your Creative, Copy & Call to Action",
        summary:
          "Your visual and first line of text do 80% of the selling.",
        actions: [
          "At the Ad level, verify both your Facebook Page AND Instagram Account are selected under Identity.",
          "Upload a clear, uncluttered image (4:5 ratio) or short 15–30 second vertical video with captions.",
          "Write Primary Text: Hook (problem) → Solution/Offer → Proof/Location → Clear next step.",
          "Add a crisp Headline (under 40 characters) and pick the right Call to Action button (Send WhatsApp message, Get quote, or Learn more).",
        ],
      },
      {
        id: "step-05",
        number: "05",
        heading: "Preview, Publish & Monitor the Right Numbers",
        summary:
          "Most ads clear Meta review within 1–24 hours.",
        actions: [
          "Preview how your ad looks on Instagram Feed, Reels, Stories, and Facebook Feed—check that no text is cropped.",
          "Click Publish and wait for the status to change from 'In review' to 'Active'.",
          "After 3–7 days, measure Cost per Lead / Message and actual sales—not just Likes or Views.",
        ],
        warning:
          "Wait until Day 4 before judging results. Day 1 performance naturally fluctuates while Meta finds your ideal buyers.",
      },
    ],
    checklist: [
      "Goal-focused objective selected (Leads, Messaging, or Sales).",
      "Exact city/radius targeted (not entire country by mistake).",
      "Both Facebook Page and Instagram Account selected under Identity.",
      "Clear offer headline, crisp creative, and working CTA button verified.",
      "WhatsApp/form test submission completed before spending big.",
    ],
    faqs: [
      {
        question: "How much should a beginner spend on their first Facebook & Instagram ad?",
        answer:
          "Start with a comfortable test budget you can sustain steadily for 7 to 14 days (for example, ₹300–₹500/day in India or $15–$30 AUD/day in Australia), then scale up only after real leads come in.",
      },
      {
        question: "Is Click-to-WhatsApp better than a Website Landing Page?",
        answer:
          "For local services, salons, clinics, and quick quotes, Click-to-WhatsApp ads often get faster replies and lower cost per conversation. For higher-ticket B2B or e-commerce purchases, a dedicated landing page qualifies leads better.",
      },
      {
        question: "Why was my first ad rejected?",
        answer:
          "Common triggers include before-and-after health claims, exaggerated income promises, copyrighted music, or missing privacy policy URLs on Instant Forms. Fix the flagged line and click Request review.",
      },
    ],
    whatsappNote: {
      heading: "Run Click-to-WhatsApp ads that convert immediately",
      text: "Set up WhatsApp Business first (Guide 10) with greeting messages and quick replies so every ad click turns into a structured customer conversation.",
    },
    linkedGuideNumbers: ["06", "10"],
  },
];
