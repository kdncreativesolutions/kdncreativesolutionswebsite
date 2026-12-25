import {
  Bell,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Flag,
  Globe,
  Link2,
  MapPin,
  Menu,
  MessageCircle,
  MoreVertical,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Store,
  UserPlus,
  Users,
} from "lucide-react";
import { KDN_BRAND_PURPLE, type TutorialVisual } from "@/data/tutorials.types";

function CalloutBadge({
  n,
  className = "",
}: {
  n: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-sm ${className}`}
      style={{ backgroundColor: KDN_BRAND_PURPLE }}
      aria-label={`Step marker ${n}`}
    >
      {n}
    </span>
  );
}

function HighlightBox({
  children,
  n,
  badgePosition = "-top-3 -right-3",
  className = "",
}: {
  children: React.ReactNode;
  n: 1 | 2 | 3;
  badgePosition?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-lg border-2 bg-white/60 transition-transform ${className}`}
      style={{
        borderColor: KDN_BRAND_PURPLE,
        boxShadow: "0 0 0 3px rgba(94, 23, 235, 0.08)",
      }}
    >
      {children}
      <CalloutBadge
        n={n}
        className={`absolute z-10 ring-2 ring-white ${badgePosition}`}
      />
    </div>
  );
}

function ArrowConnector({
  direction = "right",
}: {
  direction?: "right" | "down";
}) {
  if (direction === "down") {
    return (
      <svg
        width="18"
        height="22"
        viewBox="0 0 18 22"
        fill="none"
        className="mx-auto shrink-0"
        aria-hidden
      >
        <path
          d="M9 1V19M9 19L3 13M9 19L15 13"
          stroke={KDN_BRAND_PURPLE}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="24"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      className="hidden shrink-0 sm:block"
      aria-hidden
    >
      <path
        d="M1 8H22M22 8L15 2M22 8L15 14"
        stroke={KDN_BRAND_PURPLE}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneFrame({
  label,
  osBadge,
  children,
}: {
  label: string;
  osBadge: "Android" | "iPhone";
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[270px]">
      <div className="mb-2 flex items-center justify-center gap-1.5">
        <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
          {osBadge}
        </span>
        <span className="text-[11px] font-medium text-neutral-500">{label}</span>
      </div>
      <div className="overflow-hidden rounded-[1.75rem] border-[5px] border-neutral-800 bg-white shadow-md">
        <div className="flex items-center justify-between bg-white px-4 py-1.5 text-[9px] font-semibold text-neutral-700">
          <span>9:41</span>
          {osBadge === "iPhone" ? (
            <span className="h-2.5 w-14 rounded-full bg-neutral-900" />
          ) : (
            <span className="h-2 w-2 rounded-full bg-neutral-800" />
          )}
          <span>5G 100%</span>
        </div>
        <div className="border-t border-neutral-100 bg-white px-3 pb-4 pt-3">
          {children}
        </div>
      </div>
    </div>
  );
}

function DesktopFrame({
  url,
  platformDot,
  children,
}: {
  url: string;
  platformDot: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
        </div>
        <div className="ml-2 flex flex-1 items-center gap-2 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-[11px] text-neutral-500">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: platformDot }}
          />
          <span className="truncate font-mono text-[10px] sm:text-[11px]">
            {url}
          </span>
        </div>
      </div>
      <div className="bg-neutral-50/60 p-4 sm:p-5">{children}</div>
    </div>
  );
}

function InstagramSwitchVisual() {
  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 sm:gap-4">
      <PhoneFrame label="Profile Menu" osBadge="Android">
        <div className="flex items-center justify-between pb-3">
          <span className="text-xs font-bold text-neutral-900">
            yourbusiness
          </span>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="p-1">
            <Menu className="h-3.5 w-3.5 text-neutral-900" />
          </HighlightBox>
        </div>
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-neutral-200 bg-neutral-100 text-[10px] font-bold text-neutral-600">
            LOGO
          </div>
          <div className="grid flex-1 grid-cols-3 text-center text-[10px] text-neutral-700">
            <div>
              <p className="font-bold text-neutral-900">12</p>
              <p>posts</p>
            </div>
            <div>
              <p className="font-bold text-neutral-900">420</p>
              <p>followers</p>
            </div>
            <div>
              <p className="font-bold text-neutral-900">88</p>
              <p>following</p>
            </div>
          </div>
        </div>
        <div className="mt-2.5 space-y-1">
          <div className="h-2 w-24 rounded bg-neutral-800/80" />
          <div className="h-1.5 w-40 rounded bg-neutral-200" />
        </div>
        <div className="mt-3 rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-[10px] text-neutral-600">
          <p className="font-semibold text-neutral-800">For professionals</p>
          <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="mt-1.5 px-2 py-1.5">
            <div className="flex items-center justify-between text-[10px] font-medium text-neutral-900">
              <span>Account type and tools</span>
              <ChevronRight className="h-3 w-3 text-neutral-400" />
            </div>
          </HighlightBox>
        </div>
      </PhoneFrame>

      <PhoneFrame label="Choose Account Type" osBadge="iPhone">
        <div className="border-b border-neutral-100 pb-2 text-center text-[11px] font-semibold text-neutral-900">
          Account type and tools
        </div>
        <div className="mt-3 space-y-2.5 text-[10px]">
          <div className="rounded-md bg-neutral-50 p-2.5 text-neutral-500">
            <p className="font-semibold text-neutral-800">Creator</p>
            <p className="mt-0.5 text-[9px]">Best for public figures & artists</p>
          </div>
          <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-neutral-900">Business</p>
                <p className="mt-0.5 text-[9px] text-neutral-600">
                  Best for retailers, local shops & service brands
                </p>
              </div>
              <span className="mt-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#0095F6] text-white">
                <Check className="h-2.5 w-2.5" />
              </span>
            </div>
          </HighlightBox>
          <div className="mt-3 rounded-lg bg-[#0095F6] py-2 text-center text-[11px] font-semibold text-white">
            Switch to professional account
          </div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function FacebookCreatePageVisual() {
  return (
    <DesktopFrame url="facebook.com/pages/create" platformDot="#1877F2">
      <div className="grid gap-4 md:grid-cols-[200px_1fr]">
        <div className="space-y-2 rounded-lg border border-neutral-200 bg-white p-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#1877F2]">
            <Flag className="h-4 w-4" /> Pages
          </div>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="px-2.5 py-2">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-neutral-800">
              <Flag className="h-3.5 w-3.5 text-[#1877F2]" />
              Your Pages
            </div>
          </HighlightBox>
          <HighlightBox n={2} badgePosition="-bottom-2.5 -right-2.5" className="p-0.5">
            <div className="flex items-center justify-center gap-1 rounded-md bg-[#E7F3FF] px-2 py-1.5 text-[11px] font-semibold text-[#1877F2]">
              <Plus className="h-3.5 w-3.5" /> Create new Page
            </div>
          </HighlightBox>
        </div>

        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <p className="text-xs font-bold text-neutral-900">Create a Page</p>
          <div className="mt-3 space-y-2.5 text-[11px]">
            <div className="rounded-md border border-neutral-200 px-3 py-2 text-neutral-500">
              Page name (required) · <span className="text-neutral-800">Your Business Name</span>
            </div>
            <div className="rounded-md border border-neutral-200 px-3 py-2 text-neutral-500">
              Category (required) · <span className="text-neutral-800">Marketing Agency</span>
            </div>
            <div className="rounded-md border border-neutral-200 px-3 py-2 text-neutral-500">
              Bio (optional) · What you offer & city served
            </div>
            <div className="flex justify-end pt-1">
              <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="p-0.5">
                <span className="inline-block rounded-md bg-[#1877F2] px-4 py-1.5 text-[11px] font-semibold text-white">
                  Create Page
                </span>
              </HighlightBox>
            </div>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
}

function MetaPortfolioVisual() {
  return (
    <DesktopFrame url="business.facebook.com/settings" platformDot="#0866FF">
      <div className="grid items-center gap-4 md:grid-cols-[1.1fr_auto_1.2fr]">
        <div className="space-y-2.5 rounded-lg border border-neutral-200 bg-white p-3.5">
          <p className="text-[11px] font-bold text-neutral-900">
            Meta Business Suite
          </p>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="px-2.5 py-2">
            <div className="flex items-center justify-between text-[11px] font-medium text-neutral-800">
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-neutral-500" />
                Portfolio selector
              </span>
              <ChevronRight className="h-3 w-3 rotate-90 text-neutral-400" />
            </div>
          </HighlightBox>
          <HighlightBox n={2} badgePosition="-bottom-2.5 -right-2.5" className="p-0.5">
            <div className="flex items-center justify-center gap-1.5 rounded-md bg-[#0866FF] px-3 py-1.5 text-[11px] font-semibold text-white">
              <Plus className="h-3.5 w-3.5" /> Create a business portfolio
            </div>
          </HighlightBox>
        </div>

        <ArrowConnector />

        <div className="rounded-lg border border-neutral-200 bg-white p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
            <Building2 className="h-4 w-4 text-[#0866FF]" />
            Business Portfolio Details
          </div>
          <div className="mt-2.5 space-y-2 text-[11px]">
            <div className="rounded border border-neutral-200 px-2.5 py-1.5 text-neutral-700">
              Business name: Your Legal Brand Name
            </div>
            <div className="rounded border border-neutral-200 px-2.5 py-1.5 text-neutral-700">
              Your name: Owner Full Name
            </div>
            <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="px-2.5 py-1.5">
              <p className="text-neutral-900 font-medium">
                Email: owner@yourbusiness.com
              </p>
            </HighlightBox>
            <div className="flex justify-end pt-1">
              <span className="rounded-md bg-[#0866FF] px-3.5 py-1 text-[11px] font-semibold text-white">
                Create
              </span>
            </div>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
}

function MetaConnectIgFbVisual() {
  return (
    <DesktopFrame url="facebook.com/settings?tab=linked_accounts" platformDot="#1877F2">
      <div className="grid gap-4 md:grid-cols-[190px_1fr]">
        <div className="space-y-1.5 rounded-lg border border-neutral-200 bg-white p-3 text-[11px]">
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Page Settings
          </p>
          <div className="rounded px-2 py-1.5 text-neutral-500">General</div>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="px-2 py-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-[#1877F2]">
              <Link2 className="h-3.5 w-3.5" /> Linked accounts
            </div>
          </HighlightBox>
          <div className="rounded px-2 py-1.5 text-neutral-500">Privacy</div>
        </div>

        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-3">
            <div>
              <p className="text-xs font-bold text-neutral-900">Instagram</p>
              <p className="text-[10px] text-neutral-500">
                Manage messages, comments & ads together
              </p>
            </div>
            <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="p-0.5">
              <span className="inline-block rounded-md bg-[#1877F2] px-3 py-1.5 text-[11px] font-semibold text-white">
                Connect account
              </span>
            </HighlightBox>
          </div>
          <div className="mt-3">
            <HighlightBox n={3} badgePosition="-bottom-2.5 -right-2.5" className="flex items-center justify-between gap-3 px-3 py-2">
              <span className="text-[11px] text-neutral-800">
                Allow access to Instagram messages in Inbox
              </span>
              <span className="flex h-5 w-9 items-center justify-end rounded-full bg-[#1877F2] px-0.5">
                <span className="h-4 w-4 rounded-full bg-white shadow-sm" />
              </span>
            </HighlightBox>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
}

function MetaPartnerAccessVisual() {
  return (
    <DesktopFrame url="business.facebook.com/settings/partners" platformDot="#0866FF">
      <div className="grid gap-4 md:grid-cols-[175px_1fr]">
        <div className="space-y-1 rounded-lg border border-neutral-200 bg-white p-3 text-[11px]">
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Users
          </p>
          <div className="rounded px-2 py-1.5 text-neutral-500">People</div>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="px-2 py-1.5">
            <div className="flex items-center gap-1.5 font-semibold text-[#0866FF]">
              <Users className="h-3.5 w-3.5" /> Partners
            </div>
          </HighlightBox>
          <div className="rounded px-2 py-1.5 text-neutral-500">System users</div>
        </div>

        <div className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-neutral-900">
              Give a partner access to your assets
            </p>
            <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="px-2.5 py-1">
              <span className="font-mono text-[10px] text-neutral-700">
                ID: 1234 5678 9012 345
              </span>
            </HighlightBox>
          </div>

          <HighlightBox n={3} badgePosition="-bottom-2.5 -right-2.5" className="p-3">
            <div className="grid gap-2 text-[11px] sm:grid-cols-3">
              {["Pages: Content & Ads", "Instagram: Messages & Ads", "Ad Account: Manage"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded border border-neutral-200 bg-neutral-50 px-2 py-1.5"
                >
                  <span className="text-[10px] font-medium text-neutral-800">{item}</span>
                  <span className="h-3 w-3 shrink-0 rounded-full bg-[#0866FF]" />
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[10px]">
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <ShieldCheck className="h-3.5 w-3.5" /> Full Control stays with you
              </span>
              <span className="rounded bg-[#0866FF] px-3 py-1 font-semibold text-white">
                Save changes
              </span>
            </div>
          </HighlightBox>
        </div>
      </div>
    </DesktopFrame>
  );
}

function MetaAdsBillingVisual() {
  return (
    <DesktopFrame url="business.facebook.com/billing_hub/payment_settings" platformDot="#0866FF">
      <div className="grid items-stretch gap-4 md:grid-cols-3">
        <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Accounts
          </p>
          <p className="mt-1 text-xs font-bold text-neutral-900">Ad accounts</p>
          <div className="mt-3 rounded bg-[#0866FF] px-2.5 py-1.5 text-center text-[10px] font-semibold text-white">
            + Create a new ad account
          </div>
        </HighlightBox>

        <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Locked at creation
          </p>
          <div className="mt-2 space-y-1.5 text-[11px]">
            <div className="flex items-center gap-1.5 rounded border border-neutral-200 px-2 py-1 text-neutral-800">
              <Clock className="h-3 w-3 text-neutral-500" /> Time zone: Local
            </div>
            <div className="flex items-center gap-1.5 rounded border border-neutral-200 px-2 py-1 text-neutral-800">
              <Globe className="h-3 w-3 text-neutral-500" /> Currency: INR / AUD
            </div>
          </div>
        </HighlightBox>

        <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Billing & Payments
          </p>
          <div className="mt-2 flex items-center gap-2 rounded border border-neutral-200 bg-neutral-50 px-2.5 py-2 text-[11px] font-medium text-neutral-800">
            <CreditCard className="h-4 w-4 text-[#0866FF]" />
            Card / UPI / Tax ID
          </div>
          <p className="mt-2 text-right text-[10px] font-semibold text-[#0866FF]">
            + Add payment method
          </p>
        </HighlightBox>
      </div>
    </DesktopFrame>
  );
}

function MetaFirstAdVisual() {
  return (
    <DesktopFrame url="adsmanager.facebook.com/adsmanager" platformDot="#16A34A">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
            <span>Campaigns</span>
            <span className="text-neutral-300">/</span>
            <span className="font-normal text-neutral-500">Ad Sets</span>
            <span className="text-neutral-300">/</span>
            <span className="font-normal text-neutral-500">Ads</span>
          </div>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="p-0.5">
            <span className="inline-flex items-center gap-1 rounded bg-[#16A34A] px-3 py-1 text-[11px] font-semibold text-white">
              <Plus className="h-3.5 w-3.5" /> Create
            </span>
          </HighlightBox>
        </div>

        <div className="grid gap-3 md:grid-cols-[1.15fr_1fr]">
          <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="bg-white p-3.5">
            <p className="text-[11px] font-bold text-neutral-900">
              Choose a campaign objective
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="rounded border border-neutral-200 px-2 py-1.5 text-neutral-500">
                Awareness
              </div>
              <div className="rounded border border-neutral-200 px-2 py-1.5 text-neutral-500">
                Traffic
              </div>
              <div className="rounded border border-[#0866FF] bg-[#E7F3FF] px-2 py-1.5 font-semibold text-[#0866FF]">
                Engagement (WhatsApp)
              </div>
              <div className="rounded border border-[#0866FF] bg-[#E7F3FF] px-2 py-1.5 font-semibold text-[#0866FF]">
                Leads (Forms/Calls)
              </div>
            </div>
          </HighlightBox>

          <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="bg-white p-3.5">
            <p className="text-[11px] font-bold text-neutral-900">
              Ad Set & Launch Check
            </p>
            <div className="mt-2 space-y-1.5 text-[10px] text-neutral-700">
              <div className="flex justify-between rounded bg-neutral-50 px-2 py-1">
                <span>Daily budget</span>
                <span className="font-semibold">₹300 / $15+</span>
              </div>
              <div className="flex justify-between rounded bg-neutral-50 px-2 py-1">
                <span>Location</span>
                <span className="font-semibold">City + 10km radius</span>
              </div>
              <div className="flex justify-end pt-1">
                <span className="rounded bg-[#0866FF] px-3 py-1 font-semibold text-white">
                  Publish
                </span>
              </div>
            </div>
          </HighlightBox>
        </div>
      </div>
    </DesktopFrame>
  );
}

function GbpCreateVerifyVisual() {
  return (
    <DesktopFrame url="google.com/business" platformDot="#1A73E8">
      <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1.2fr]">
        <div className="rounded-lg border border-neutral-200 bg-white p-4 text-center">
          <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[#E8F0FE] text-[#1A73E8]">
            <Store className="h-5 w-5" />
          </div>
          <p className="mt-2 text-xs font-bold text-neutral-900">
            Google Business Profile
          </p>
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="mt-3 inline-block p-0.5">
            <span className="inline-block rounded-md bg-[#1A73E8] px-4 py-1.5 text-[11px] font-semibold text-white">
              Manage now
            </span>
          </HighlightBox>
        </div>

        <ArrowConnector />

        <div className="space-y-2.5 rounded-lg border border-neutral-200 bg-white p-4 text-[11px]">
          <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="px-3 py-2">
            <p className="text-[10px] text-neutral-500">Exact Name & Category</p>
            <p className="font-semibold text-neutral-900">
              Your Business Name · Local Shop
            </p>
          </HighlightBox>
          <HighlightBox n={3} badgePosition="-bottom-2.5 -right-2.5" className="px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-900">
                <MapPin className="h-3.5 w-3.5 text-[#1A73E8]" />
                Verify listing
              </span>
              <span className="rounded-full bg-[#E6F4EA] px-2 py-0.5 text-[10px] font-semibold text-[#137333]">
                Video / Phone / Email
              </span>
            </div>
          </HighlightBox>
        </div>
      </div>
    </DesktopFrame>
  );
}

function GbpUserAccessVisual() {
  return (
    <DesktopFrame url="google.com/search?q=my+business" platformDot="#1A73E8">
      <div className="grid gap-4 md:grid-cols-[1fr_1.15fr]">
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
              <Search className="h-3.5 w-3.5 text-[#1A73E8]" />
              Your business on Google
            </div>
            <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="p-0.5">
              <MoreVertical className="h-4 w-4 text-neutral-700" />
            </HighlightBox>
          </div>
          <div className="mt-3 space-y-1.5 rounded-lg border border-neutral-200 bg-neutral-50 p-2 text-[11px]">
            <div className="px-2 py-1 text-neutral-500">
              Business Profile settings
            </div>
            <HighlightBox n={2} badgePosition="-top-2.5 -right-2.5" className="bg-white px-2.5 py-1.5">
              <span className="flex items-center gap-1.5 font-semibold text-[#1A73E8]">
                <Settings className="h-3.5 w-3.5" /> People and access
              </span>
            </HighlightBox>
          </div>
        </div>

        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-neutral-900">Invite user</p>
            <span className="text-[10px] font-medium text-neutral-500">
              Keep Primary Owner
            </span>
          </div>
          <div className="mt-2.5 space-y-2 text-[11px]">
            <div className="rounded border border-neutral-200 px-2.5 py-1.5 text-neutral-700">
              agency@example.com
            </div>
            <HighlightBox n={3} badgePosition="-bottom-2.5 -right-2.5" className="p-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-900">
                  <UserPlus className="h-3.5 w-3.5 text-[#1A73E8]" />
                  Role: Manager
                </span>
                <span className="rounded bg-[#1A73E8] px-3 py-1 text-[10px] font-semibold text-white">
                  Invite
                </span>
              </div>
            </HighlightBox>
          </div>
        </div>
      </div>
    </DesktopFrame>
  );
}

function WhatsAppBusinessVisual() {
  return (
    <div className="grid items-start gap-6 sm:grid-cols-2 sm:gap-4">
      <PhoneFrame label="Business Tools" osBadge="Android">
        <div className="flex items-center justify-between rounded-md bg-[#075E54] px-3 py-2 text-xs font-semibold text-white">
          <span>WhatsApp Business</span>
          <MoreVertical className="h-3.5 w-3.5" />
        </div>
        <div className="mt-3 space-y-2 text-[10px]">
          <HighlightBox n={1} badgePosition="-top-2.5 -right-2.5" className="px-2.5 py-2">
            <div className="flex items-center justify-between font-semibold text-neutral-900">
              <span className="flex items-center gap-1.5">
                <Store className="h-3.5 w-3.5 text-[#25D366]" /> Tools
              </span>
              <ChevronRight className="h-3 w-3 text-neutral-400" />
            </div>
          </HighlightBox>
          <HighlightBox n={2} badgePosition="-bottom-2.5 -right-2.5" className="px-2.5 py-2">
            <p className="font-semibold text-neutral-900">Business profile</p>
            <p className="text-[9px] text-neutral-500">Logo · Hours · Pin · Website</p>
          </HighlightBox>
          <div className="rounded border border-neutral-200 px-2.5 py-1.5 text-neutral-600">
            Catalog & Labels
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame label="Automated Replies" osBadge="iPhone">
        <div className="border-b border-neutral-100 pb-2 text-center text-[11px] font-semibold text-neutral-900">
          Messaging tools
        </div>
        <HighlightBox n={3} badgePosition="-top-2.5 -right-2.5" className="mt-3 space-y-2 p-2.5 text-[10px]">
          {[
            { label: "Greeting message", sub: "Reply instantly to new leads" },
            { label: "Away message", sub: "Outside opening hours" },
            { label: "Quick replies", sub: "Shortcuts: /price /location" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded bg-neutral-50 px-2 py-1.5"
            >
              <div>
                <p className="font-semibold text-neutral-900">{row.label}</p>
                <p className="text-[9px] text-neutral-500">{row.sub}</p>
              </div>
              <span className="flex h-4 w-7 items-center justify-end rounded-full bg-[#25D366] px-0.5">
                <span className="h-3 w-3 rounded-full bg-white" />
              </span>
            </div>
          ))}
        </HighlightBox>
        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-[#E7F8ED] px-2.5 py-1.5 text-[10px] font-medium text-[#128C7E]">
          <MessageCircle className="h-3.5 w-3.5" /> Ready for wa.me link
        </div>
      </PhoneFrame>
    </div>
  );
}

export function AnnotatedIllustration({ visual }: { visual: TutorialVisual }) {
  const renderScene = () => {
    switch (visual.variant) {
      case "ig-switch-professional":
        return <InstagramSwitchVisual />;
      case "fb-create-page":
        return <FacebookCreatePageVisual />;
      case "meta-portfolio-setup":
        return <MetaPortfolioVisual />;
      case "meta-connect-ig-fb":
        return <MetaConnectIgFbVisual />;
      case "meta-partner-access":
        return <MetaPartnerAccessVisual />;
      case "meta-ads-billing":
        return <MetaAdsBillingVisual />;
      case "meta-first-ad":
        return <MetaFirstAdVisual />;
      case "gbp-create-verify":
        return <GbpCreateVerifyVisual />;
      case "gbp-user-access":
        return <GbpUserAccessVisual />;
      case "wa-business-setup":
        return <WhatsAppBusinessVisual />;
    }
  };

  return (
    <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-white p-5 shadow-soft sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: KDN_BRAND_PURPLE }}
          />
          {visual.platformName} Walkthrough Diagram
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
          <Bell className="h-3 w-3 text-[#5E17EB]" />
          {visual.layout === "mobile-comparison"
            ? "Android & iPhone"
            : "Desktop View"}
        </span>
      </div>

      {/* White background canvas per KDN Annotation System */}
      <div className="rounded-2xl border border-neutral-100 bg-white p-2 sm:p-4">
        {renderScene()}
      </div>

      {/* Numbered Legend */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
        {visual.annotations.map((ann) => (
          <div
            key={ann.number}
            className="flex items-start gap-2.5 rounded-xl border border-neutral-100 bg-surface-muted/70 px-3 py-2.5"
          >
            <CalloutBadge n={ann.number} />
            <p className="text-xs leading-snug text-ink-soft">{ann.label}</p>
          </div>
        ))}
      </div>

      {/* Required caption per KDN Visual & Screenshot Design Guidelines */}
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-3 text-[11px] text-neutral-500">
        <span className="font-medium">{visual.caption}</span>
        <span>
          Annotations in KDN Royal Purple{" "}
          <span
            className="font-mono font-semibold"
            style={{ color: KDN_BRAND_PURPLE }}
          >
            #5E17EB
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
