"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { addPropertyControls, ControlType } from "@/deframer";
import SubmissionsView from "@/code/admin-submissions";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Newspaper,
  Search,
  Plus,
  Trash2,
  Pencil,
  Users,
  Menu,
  LogOut,
  FolderKanban,
  MessageSquareQuote,
  Building2,
  Mail,
  Handshake,
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  LockKeyhole,
  Video,
  Home,
  Settings,
  Images,
  Eye,
  Upload,
} from "lucide-react";

type Props = {
  apiBaseUrl?: string;
  style?: React.CSSProperties;
};

type ModuleKey =
  | "Dashboard"
  | "Job Positions"
  | "News & Articles"
  | "Projects"
  | "Testimonials"
  | "Clients & Sectors"
  | "Partners"
  | "Homepage Content"
  | "Services"
  | "Gallery"
  | "Applications"
  | "Contact Messages"
  | "Partner Inquiries";

type RecordItem = Record<string, any> & { id: number };

type FieldDef = {
  key: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  full?: boolean;
};

type PageMeta = {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
};

const EMPTY_META: PageMeta = {
  current_page: 1,
  last_page: 1,
  per_page: 20,
  total: 0,
};

const NAV = [
  {
    label: "WORKSPACE",
    items: [{ name: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "WEBSITE CONTENT",
    items: [
      { name: "Homepage Content", icon: Home },
      { name: "Services", icon: Settings },
      { name: "Partners", icon: Handshake },
      { name: "Media", icon: Images },
      { name: "Job Positions", icon: BriefcaseBusiness },
      { name: "Projects", icon: FolderKanban },
      { name: "Testimonials", icon: MessageSquareQuote },
      { name: "Clients & Sectors", icon: Building2 },
    ],
  },
  {
    label: "FORM SUBMISSIONS",
    items: [
      { name: "Applications", icon: Users },
      { name: "Contact Messages", icon: Mail },
      { name: "Partner Inquiries", icon: Handshake },
    ],
  },
];

const C = {
  navy: "#102E49",
  teal: "#159EAE",
  cyan: "#35C7CF",
  blue: "#168dcc",
  bg: "#F7FAFC",
  white: "#FFFFFF",
  text: "#496273",
  muted: "#8293A0",
  border: "#E5EDF2",
  pale: "#EAF6FD",
  red: "#C94D4D",
};

const styles = `
* { box-sizing: border-box; }

.bo-admin, .bo-admin * { box-sizing: border-box; }

.bo-admin {
  min-height: 100vh;
  width: 100%;
  display: flex;
  background: ${C.bg};
  color: ${C.navy};
  font-family: Inter, Arial, sans-serif;
  font-size: 14px;
}

.bo-sidebar {
  width: 252px;
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 30;
  background: #fff;
  border-right: 1px solid ${C.border};
  padding: 25px 17px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  transition: transform .22s;
}

.bo-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 8px 25px;
  border-bottom: 1px solid #edf1f4;
}

.bo-brand-mark {
  width: 39px;
  height: 39px;
  border-radius: 11px;
  background: #e7f5fd;
  color: ${C.blue};
  display: grid;
  place-items: center;
  font-size: 19px;
  font-weight: 800;
}

.bo-brand strong { font-size: 17px; letter-spacing: -.5px; }

.bo-brand small {
  display: block;
  font-size: 10px;
  color: #91a0ac;
  margin-top: 4px;
  letter-spacing: 1.1px;
}

.bo-nav-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #9aa9b5;
  padding: 24px 10px 9px;
}

.bo-nav {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 12px;
  margin: 2px 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #657888;
  text-align: left;
  font: 600 12px Inter, Arial;
  cursor: pointer;
}

.bo-nav:hover { background: #f5f9fb; }
.bo-nav.active { background: ${C.pale}; color: ${C.blue}; }

.bo-side-foot {
  margin-top: auto;
  padding: 15px 10px 3px;
  border-top: 1px solid #edf1f4;
  color: #9aa8b3;
  font-size: 11px;
  line-height: 1.7;
}

.bo-main {
  margin-left: 252px;
  width: calc(100% - 252px);
  min-height: 100vh;
}

.bo-top {
  height: 72px;
  background: #fff;
  border-bottom: 1px solid ${C.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 34px;
  position: sticky;
  top: 0;
  z-index: 20;
}

.bo-crumb { font-size: 12px; color: #92a0aa; }
.bo-crumb strong { color: ${C.navy}; font-size: 13px; }

.bo-user { display: flex; align-items: center; gap: 10px; }

.bo-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${C.pale};
  color: ${C.blue};
  font-weight: 800;
}

.bo-user strong { font-size: 12px; }
.bo-user small { display: block; color: ${C.muted}; font-size: 10px; margin-top: 3px; }

.bo-content { max-width: 1450px; margin: 0 auto; padding: 32px 34px; }

.bo-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.bo-heading h1 {
  font-size: 25px;
  letter-spacing: -.7px;
  margin: 0 0 7px;
  font-weight: 700;
}

.bo-heading p { margin: 0; color: ${C.muted}; font-size: 13px; line-height: 1.6; }

.bo-btn {
  border: 0;
  background: ${C.blue};
  color: #fff;
  border-radius: 8px;
  padding: 10px 15px;
  font: 700 12px Inter, Arial;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}

.bo-btn:hover { background: #087bb7; }
.bo-btn.secondary { background: #fff; border: 1px solid ${C.border}; color: ${C.text}; }
.bo-btn:disabled { opacity: .55; cursor: not-allowed; }

.bo-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 22px;
}

.bo-card, .bo-panel { background: #fff; border: 1px solid ${C.border}; border-radius: 12px; }
.bo-card { padding: 20px; }
.bo-stat { display: flex; align-items: center; justify-content: space-between; }
.bo-stat span { font-size: 12px; color: ${C.muted}; }
.bo-stat strong { display: block; font-size: 27px; margin-top: 12px; letter-spacing: -.7px; }

.bo-stat-icon {
  width: 39px;
  height: 39px;
  border-radius: 10px;
  background: ${C.pale};
  color: ${C.blue};
  display: grid;
  place-items: center;
}

.bo-panel { overflow: hidden; margin-bottom: 18px; }

.bo-panel-head {
  padding: 17px 20px;
  border-bottom: 1px solid #edf1f4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.bo-panel-head h3 { margin: 0; font-size: 14px; }

.bo-search { position: relative; width: min(290px, 100%); }
.bo-search svg { position: absolute; left: 11px; top: 10px; color: #9aa9b5; }

.bo-search input {
  width: 100%;
  padding: 9px 10px 9px 33px;
  border: 1px solid ${C.border};
  border-radius: 8px;
  font: 12px Inter, Arial;
}

.bo-table-wrap { overflow: auto; }
.bo-table { width: 100%; border-collapse: collapse; min-width: 650px; }

.bo-table th {
  text-align: left;
  background: #fafcfd;
  color: #91a0ac;
  padding: 12px 18px;
  font-size: 10px;
  letter-spacing: .8px;
  text-transform: uppercase;
  white-space: nowrap;
}

.bo-table td {
  padding: 14px 18px;
  border-top: 1px solid #f0f3f5;
  color: ${C.text};
  font-size: 12px;
  vertical-align: middle;
}

.bo-table td strong { color: #263d4d; font-size: 12px; }

.bo-badge {
  display: inline-flex;
  padding: 5px 9px;
  border-radius: 30px;
  background: ${C.pale};
  color: ${C.blue};
  font-size: 10px;
  font-weight: 700;
}

.bo-badge.draft { background: #fff5e5; color: #b7791f; }
.bo-badge.hidden { background: #f0f2f4; color: #788692; }
.bo-badge.completed { background: #e9f8ef; color: #27834e; }

.bo-actions { display: flex; gap: 6px; }

.bo-icon-btn {
  width: 30px;
  height: 30px;
  border: 1px solid ${C.border};
  border-radius: 7px;
  background: #fff;
  color: #718391;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.bo-icon-btn:hover { color: ${C.blue}; border-color: #9ed6f2; }

.bo-empty { padding: 44px 20px; text-align: center; color: #95a3ad; font-size: 12px; }
.bo-quick { padding: 18px; display: flex; gap: 10px; flex-wrap: wrap; }

.bo-modal-bg {
  position: fixed;
  inset: 0;
  background: #102b3b80;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 18px;
}

.bo-modal {
  width: min(760px, 100%);
  max-height: 90vh;
  overflow: auto;
  background: #fff;
  border-radius: 14px;
  padding: 24px;
  box-shadow: 0 20px 70px #17344930;
}

.bo-modal-head { display: flex; justify-content: space-between; gap: 15px; align-items: flex-start; margin-bottom: 20px; }
.bo-modal h2 { font-size: 19px; margin: 0 0 6px; }
.bo-modal p { font-size: 12px; color: ${C.muted}; margin: 0; line-height: 1.6; }

.bo-form { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.bo-field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.bo-field.full { grid-column: 1 / -1; }
.bo-field label { font-size: 11px; font-weight: 700; color: ${C.text}; }

.bo-field input, .bo-field select, .bo-field textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #dfe7ec;
  border-radius: 8px;
  background: #fff;
  color: #253b4a;
  font: 12px Inter, Arial;
  outline: none;
}

.bo-field textarea { min-height: 115px; resize: vertical; }
.bo-field input:focus, .bo-field textarea:focus, .bo-field select:focus { border-color: ${C.teal}; }

.bo-modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }

.bo-alert {
  padding: 11px 13px;
  border-radius: 8px;
  background: #fff5e9;
  color: #98621b;
  font-size: 12px;
  line-height: 1.6;
  margin-bottom: 16px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.bo-notice {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 100;
  background: #173d52;
  color: #fff;
  border-radius: 9px;
  padding: 12px 16px;
  font-size: 12px;
  box-shadow: 0 8px 28px #102e4930;
}

.bo-login { min-height: 100vh; width: 100%; display: grid; place-items: center; background: ${C.bg}; padding: 20px; }

.bo-login-card {
  width: min(410px, 100%);
  background: #fff;
  border: 1px solid ${C.border};
  border-radius: 15px;
  padding: 30px;
}

.bo-login-card h1 { font-size: 22px; margin: 20px 0 7px; }
.bo-login-card p { color: ${C.muted}; font-size: 12px; line-height: 1.7; margin: 0 0 22px; }
.bo-login-card .bo-field { margin-bottom: 14px; }
.bo-login-card .bo-btn { width: 100%; padding: 12px; }
.bo-mobile-toggle { display: none; }
.bo-hint { font-size: 11px; color: ${C.muted}; line-height: 1.6; }
.bo-preview { max-width: 100%; max-height: 130px; object-fit: contain; border: 1px solid ${C.border}; border-radius: 8px; margin-top: 8px; }
.bo-testimonial-logo-upload { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding: 16px; border: 1px dashed #bfd2dc; border-radius: 11px; background: #f8fbfd; }
.bo-testimonial-logo-upload input { display: none; }
.bo-testimonial-logo-pick { min-height: 42px; padding: 10px 14px; border: 1px solid #dfe7ec; border-radius: 9px; background: #fff; color: ${C.text}; display: inline-flex; align-items: center; justify-content: center; gap: 8px; font: 700 12px Inter,Arial,sans-serif; cursor: pointer; }
.bo-testimonial-logo-pick:hover { border-color: ${C.teal}; color: ${C.blue}; }
.bo-testimonial-logo-preview { width: 104px; height: 76px; padding: 7px; display: grid; place-items: center; border: 1px solid ${C.border}; border-radius: 9px; background: #fff; }
.bo-testimonial-logo-preview img { display: block; max-width: 100%; max-height: 100%; object-fit: contain; }
.bo-testimonial-logo-meta { min-width: 0; flex: 1; }
.bo-testimonial-logo-meta strong { display: block; overflow-wrap: anywhere; color: ${C.navy}; font-size: 12px; }
.bo-testimonial-logo-meta span { display: block; margin-top: 5px; color: ${C.muted}; font-size: 11px; line-height: 1.5; }
.bo-testimonial-logo-actions { display: flex; flex-wrap: wrap; gap: 7px; }
@media(max-width: 600px) { .bo-testimonial-logo-upload { align-items: flex-start; } .bo-testimonial-logo-preview { width: 84px; height: 68px; } .bo-testimonial-logo-actions { width: 100%; } }

.bo-filter-bar {
  padding: 15px 20px;
  display: flex;
  gap: 12px;
  align-items: end;
  flex-wrap: wrap;
  border-bottom: 1px solid #edf1f4;
}

.bo-filter-bar .bo-field { min-width: 145px; flex: 1; max-width: 230px; }
.bo-filter-bar .bo-field input,
.bo-filter-bar .bo-field select { padding: 9px; }

.bo-pagination {
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  border-top: 1px solid ${C.border};
}

.bo-pagination-buttons { display: flex; gap: 8px; }

/* Gallery */
.bo-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
  padding: 20px;
}

.bo-gallery-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid ${C.border};
  border-radius: 12px;
  background: #fff;
  transition: box-shadow .18s, transform .18s;
}

.bo-gallery-card:hover {
  box-shadow: 0 8px 25px #102e4910;
  transform: translateY(-2px);
}

.bo-gallery-image {
  width: 100%;
  height: 190px;
  object-fit: cover;
  display: block;
  background: #eef4f7;
}

.bo-gallery-placeholder {
  height: 190px;
  display: grid;
  place-items: center;
  background: #eef4f7;
  color: #9aabb7;
}

.bo-gallery-body { padding: 14px; }
.bo-gallery-body h3 { margin: 0 0 7px; font-size: 13px; color: ${C.navy}; }
.bo-gallery-body p { margin: 0 0 12px; color: ${C.muted}; font-size: 11px; line-height: 1.6; }
.bo-gallery-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.bo-gallery-actions { display: flex; gap: 7px; align-items: center; }

.bo-gallery-toolbar {
  padding: 15px 20px;
  display: flex;
  align-items: end;
  gap: 12px;
  flex-wrap: wrap;
  border-bottom: 1px solid #edf1f4;
}

.bo-gallery-toolbar .bo-field { min-width: 150px; max-width: 230px; flex: 1; }

.bo-gallery-preview {
  width: 100%;
  max-height: 220px;
  object-fit: contain;
  border: 1px solid ${C.border};
  border-radius: 9px;
  background: #f6f9fb;
  margin-top: 8px;
}

@media(max-width: 1100px) {
  .bo-gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media(max-width: 900px) {
  .bo-sidebar { transform: translateX(-100%); box-shadow: none; }
  .bo-sidebar.open { transform: translateX(0); box-shadow: 15px 0 40px #102e4920; }
  .bo-main { margin-left: 0; width: 100%; }
  .bo-mobile-toggle { display: grid; }
  .bo-top { padding: 0 18px; }
  .bo-content { padding: 25px 17px; }
  .bo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media(max-width: 600px) {
  .bo-grid { grid-template-columns: 1fr; }
  .bo-form { grid-template-columns: 1fr; }
  .bo-field.full { grid-column: auto; }
  .bo-heading h1 { font-size: 22px; }
  .bo-content { padding: 22px 13px; }
  .bo-modal { padding: 19px; }
  .bo-filter-bar .bo-field { max-width: none; min-width: 100%; }
  .bo-gallery-grid { grid-template-columns: 1fr; padding: 13px; }
  .bo-gallery-toolbar .bo-field { max-width: none; min-width: 100%; }
}

/* Modern, minimal workspace polish */
.bo-admin { background: #f5f8fb; letter-spacing: -0.01em; }
.bo-sidebar { width: 264px; padding: 24px 16px; background: rgba(255,255,255,.96); border-right-color: #e8eef3; box-shadow: 8px 0 30px rgba(16,46,73,.025); }
.bo-brand { padding: 2px 9px 24px; }
.bo-brand-mark { border-radius: 13px; background: linear-gradient(135deg, #e6f8fa, #eaf2ff); color: #159eae; box-shadow: inset 0 0 0 1px #d9eef2; }
.bo-brand strong { font-size: 16px; }
.bo-nav-label { padding-top: 26px; color: #9aaab6; font-size: 9px; letter-spacing: 1.45px; }
.bo-nav { min-height: 42px; border-radius: 11px; padding: 11px 13px; font-size: 12px; transition: background .2s ease, color .2s ease, transform .2s ease; }
.bo-nav:hover { background: #f1f7f9; color: #159eae; transform: translateX(2px); }
.bo-nav.active { background: linear-gradient(100deg, #e8f7f8, #eef7fc); color: #087f91; box-shadow: inset 3px 0 0 #159eae; }
.bo-main { margin-left: 264px; width: calc(100% - 264px); }
.bo-top { height: 70px; background: rgba(255,255,255,.9); backdrop-filter: blur(14px); border-bottom-color: #e9eff3; }
.bo-content { padding: 34px clamp(20px, 3vw, 42px); animation: bo-enter .42s cubic-bezier(.2,.75,.25,1) both; }
.bo-heading { margin-bottom: 24px; }
.bo-heading h1 { letter-spacing: -.8px; font-size: 27px; font-weight: 750; }
.bo-heading p { color: #8193a1; font-size: 12px; }
.bo-card, .bo-panel { border: 1px solid #e8eef3; border-radius: 16px; box-shadow: 0 5px 22px rgba(16,46,73,.035); transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; }
.bo-card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(16,46,73,.075); border-color: #dce9ee; }
.bo-panel { overflow: hidden; }
.bo-btn { border-radius: 10px; box-shadow: 0 3px 9px rgba(21,158,174,.12); transition: transform .18s ease, box-shadow .18s ease, filter .18s ease; }
.bo-btn:hover { transform: translateY(-1px); box-shadow: 0 7px 16px rgba(21,158,174,.18); filter: saturate(1.08); }
.bo-btn.secondary, .bo-icon-btn { border-radius: 10px; transition: background .18s ease, transform .18s ease; }
.bo-icon-btn:hover { transform: translateY(-1px); }
.bo-field input, .bo-field select, .bo-field textarea, .bo-search { border-radius: 10px; }
.bo-gallery-card { border-radius: 14px; overflow: hidden; box-shadow: 0 5px 18px rgba(16,46,73,.045); transition: transform .25s ease, box-shadow .25s ease; }
.bo-gallery-card:hover { transform: translateY(-5px); box-shadow: 0 14px 30px rgba(16,46,73,.11); }
.bo-media-switch { display: inline-flex; align-items: center; gap: 3px; padding: 4px; border: 1px solid #e4edf1; background: #f5f9fa; border-radius: 11px; }
.bo-media-switch button { border: 0; background: transparent; color: #718492; border-radius: 8px; padding: 8px 14px; font: 650 11px Inter,Arial,sans-serif; cursor: pointer; transition: all .2s ease; }
.bo-media-switch button:hover { color: #087f91; background: #eaf5f7; }
.bo-media-switch button.active { color: #087f91; background: #fff; box-shadow: 0 2px 7px rgba(16,46,73,.09); }
@keyframes bo-enter { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) { .bo-admin *, .bo-admin *::before, .bo-admin *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
@media(max-width: 900px) { .bo-main { margin-left: 0; width: 100%; } }

`;

const SERVICES_DEFAULT = [
  "Network & IT Infrastructure",
  "Cloud & Collaboration",
  "Cybersecurity",
  "IT Service Management",
  "Managed IT Services",
  "Identity & Access Management",
  "IT Monitoring & Observability",
  "Data Protection & Business Continuity",
  "IT Consulting & Solution Implementation",
];

const MODULES: Record<
  string,
  {
    title?: string;
    endpoint: string;
    subtitle: string;
    fields: FieldDef[];
    columns: { key: string; label: string }[];
  }
> = {
  Projects: {
    title: "Projects",
    endpoint: "/admin/projects",
    subtitle: "Manage the projects displayed in the BeOnline portfolio.",
    fields: [
      { key: "title", label: "Project title", required: true },
      { key: "client", label: "Client", required: true },
      { key: "year", label: "Year", type: "number" },
      { key: "category", label: "Category", required: true },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["ongoing", "completed"],
        required: true,
      },
      { key: "description", label: "Description", type: "textarea", full: true },
    ],
    columns: [
      { key: "title", label: "Project" },
      { key: "client", label: "Client" },
      { key: "category", label: "Category" },
      { key: "status", label: "Status" },
    ],
  },

  Testimonials: {
    title: "Testimonials",
    endpoint: "/admin/testimonials",
    subtitle: "Manage customer feedback and published recommendations.",
    fields: [
      { key: "organization", label: "Organization", required: true },
      { key: "sector", label: "Sector", required: true },
      { key: "text", label: "Testimonial", type: "textarea", full: true, required: true },
      {
        key: "is_published",
        label: "Published",
        type: "select",
        options: ["true", "false"],
      },
      { key: "sort_order", label: "Display order", type: "number" },
    ],
    columns: [
      { key: "organization", label: "Organization" },
      { key: "sector", label: "Sector" },
      { key: "is_published", label: "Published" },
      { key: "sort_order", label: "Order" },
    ],
  },

  "Clients & Sectors": {
    title: "Clients & Sectors",
    endpoint: "/admin/clients",
    subtitle: "Manage client organizations and their industry groupings.",
    fields: [
      { key: "name", label: "Organization name", required: true },
      { key: "client_sector_id", label: "Sector", type: "sector", required: true },
      { key: "detail", label: "Short description" },
      {
        key: "is_published",
        label: "Published",
        type: "select",
        options: ["true", "false"],
      },
      { key: "sort_order", label: "Display order", type: "number" },
    ],
    columns: [
      { key: "name", label: "Organization" },
      { key: "sector.name", label: "Sector" },
      { key: "detail", label: "Description" },
      { key: "is_published", label: "Published" },
    ],
  },

  Partners: {
    title: "Partners",
    endpoint: "/admin/partners",
    subtitle: "Add and manage BeOnline technology and business partners.",
    fields: [
      { key: "name", label: "Partner name", required: true },
      { key: "category", label: "Partner category" },
      { key: "website_url", label: "Website URL" },
      { key: "description", label: "Description", type: "textarea", full: true },
      {
        key: "is_published",
        label: "Published",
        type: "select",
        options: ["true", "false"],
      },
      { key: "sort_order", label: "Display order", type: "number" },
    ],
    columns: [
      { key: "name", label: "Partner" },
      { key: "category", label: "Category" },
      { key: "website_url", label: "Website" },
      { key: "is_published", label: "Published" },
    ],
  },
  "Job Positions": {
    title: "Job Positions",
    endpoint: "/admin/job-vacancies",
    subtitle: "Create, edit and publish job vacancies on the BeOnline careers page.",
    fields: [
      { key: "title", label: "Job title", required: true },
      { key: "slug", label: "URL slug (optional)" },
      { key: "department", label: "Department" },
      { key: "location", label: "Location" },
      {
        key: "employment_type",
        label: "Employment type",
        type: "select",
        options: ["Full-time", "Part-time", "Contract", "Internship", "Temporary"],
      },
      {
        key: "application_deadline",
        label: "Application deadline",
        type: "date",
      },
      {
        key: "status",
        label: "Publication status",
        type: "select",
        options: ["draft", "published"],
        required: true,
      },
      { key: "display_order", label: "Display order", type: "number" },
      {
        key: "description",
        label: "Job description",
        type: "textarea",
        full: true,
        required: true,
      },
      {
        key: "requirements",
        label: "Requirements",
        type: "textarea",
        full: true,
      },
      {
        key: "responsibilities",
        label: "Responsibilities",
        type: "textarea",
        full: true,
      },
    ],
    columns: [
      { key: "title", label: "Position" },
      { key: "department", label: "Department" },
      { key: "location", label: "Location" },
      { key: "employment_type", label: "Employment type" },
      { key: "application_deadline", label: "Deadline" },
      { key: "status", label: "Status" },
    ],
  },
  Services: {
    title: "Services",
    endpoint: "/admin/services",
    subtitle: "Manage the nine service pages and add or remove services.",
    fields: [
      { key: "title", label: "Service title", required: true },
      { key: "slug", label: "URL slug", required: true },
      { key: "short_description", label: "Short description", type: "textarea", full: true },
      { key: "description", label: "Main description", type: "textarea", full: true },
      { key: "content", label: "Full page content", type: "textarea", full: true },
      { key: "benefits", label: "Benefits (one per line)", type: "textarea", full: true },
      { key: "features", label: "Features (one per line)", type: "textarea", full: true },
      {
        key: "is_published",
        label: "Published",
        type: "select",
        options: ["true", "false"],
      },
      { key: "sort_order", label: "Display order", type: "number" },
    ],
    columns: [
      { key: "title", label: "Service" },
      { key: "slug", label: "URL slug" },
      { key: "is_published", label: "Published" },
      { key: "sort_order", label: "Order" },
    ],
  },
};

function Icon({ icon: I, size = 17 }: { icon: any; size?: number }) {
  return <I size={size} strokeWidth={1.8} />;
}

function valueAt(obj: any, path: string) {
  return path.split(".").reduce((value, key) => value?.[key], obj);
}

function badgeClass(value: any) {
  const s = String(value ?? "").toLowerCase();
  if (["draft", "ongoing", "false", "new"].includes(s)) return "draft";
  if (["completed", "published", "hired", "true"].includes(s)) return "completed";
  return "";
}

function displayValue(value: any) {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`bo-field ${full ? "full" : ""}`}>
      <label>{label}</label>
      {children}
    </div>
  );
}

function DataTable({
  columns,
  rows,
  actions,
}: {
  columns: { key: string; label: string }[];
  rows: RecordItem[];
  actions?: (row: RecordItem) => React.ReactNode;
}) {
  return (
    <div className="bo-table-wrap">
      <table className="bo-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column.key}>{column.label}</th>)}
            {actions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => {
                const value = valueAt(row, column.key);
                const booleanLike =
                  typeof value === "boolean" ||
                  column.key === "status" ||
                  column.key === "is_published" ||
                  column.key === "is_featured";

                return (
                  <td key={column.key}>
                    {booleanLike ? (
                      <span className={`bo-badge ${badgeClass(value)}`}>
                        {displayValue(value)}
                      </span>
                    ) : ["title", "name", "organization"].includes(column.key) ? (
                      <strong>{displayValue(value)}</strong>
                    ) : (
                      displayValue(value)
                    )}
                  </td>
                );
              })}
              {actions && <td>{actions(row)}</td>}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)}>
                <div className="bo-empty">No records found.</div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Pagination({
  meta,
  onPageChange,
}: {
  meta: PageMeta;
  onPageChange: (page: number) => void;
}) {
  if (meta.total === 0) return null;

  return (
    <div className="bo-pagination">
      <span className="bo-hint">
        Page {meta.current_page} of {meta.last_page} · {meta.total} records
      </span>
      <div className="bo-pagination-buttons">
        <button
          type="button"
          className="bo-btn secondary"
          disabled={meta.current_page <= 1}
          onClick={() => onPageChange(meta.current_page - 1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="bo-btn secondary"
          disabled={meta.current_page >= meta.last_page}
          onClick={() => onPageChange(meta.current_page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

function buildQuery(params: Record<string, any>) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) {
      query.set(key, String(value));
    }
  });

  return query.toString();
}

function getRows(response: any): RecordItem[] {
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.data)) return response.data.data;
  return [];
}

function getMeta(response: any): PageMeta {
  return {
    current_page: Number(response?.meta?.current_page || 1),
    last_page: Number(response?.meta?.last_page || 1),
    per_page: Number(response?.meta?.per_page || 20),
    total: Number(response?.meta?.total ?? getRows(response).length),
  };
}

export default function BeOnlineAdmin({ apiBaseUrl, style }: Props) {
  const base = (apiBaseUrl || "https://api.beonlineict.com/api").replace(/\/$/, "");

  const [token, setToken] = useState("");
  const [email, setEmail] = useState("admin@beonlineict.com");
  const [password, setPassword] = useState("");
  const [tab, setTab] = useState<ModuleKey>("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const [data, setData] = useState<Record<string, RecordItem[]>>({});
  const [sectors, setSectors] = useState<RecordItem[]>([]);
  const [allSectorOptions, setAllSectorOptions] = useState<RecordItem[]>([]);

  const [search, setSearch] = useState("");

  const [projectFilters, setProjectFilters] = useState({
    category: "",
    status: "",
    year: "",
  });

  const [testimonialFilters, setTestimonialFilters] = useState({
    sector: "",
    is_published: "",
  });

  const [clientFilters, setClientFilters] = useState({
    sector_id: "",
    is_published: "",
  });

  const [sectorFilters, setSectorFilters] = useState({
    is_published: "",
    has_clients: "",
  });

  const [galleryFilters, setGalleryFilters] = useState({
    category: "",
    status: "",
  });

  const [pagination, setPagination] = useState<Record<string, PageMeta>>({});
  const [sectorPagination, setSectorPagination] = useState<PageMeta>(EMPTY_META);

  const [modal, setModal] = useState<"" | "record" | "news" | "sector" | "gallery">("");
  const [editing, setEditing] = useState<RecordItem | null>(null);
  const [form, setForm] = useState<Record<string, any>>({});

  const [newsImage, setNewsImage] = useState<File | null>(null);
  const [serviceImage, setServiceImage] = useState<File | null>(null);
  const [partnerLogo, setPartnerLogo] = useState<File | null>(null);
  const [testimonialLogo, setTestimonialLogo] = useState<File | null>(null);
  const [testimonialLogoPreview, setTestimonialLogoPreview] = useState("");
  const [testimonialLogoCleared, setTestimonialLogoCleared] = useState(false);
  const [galleryImage, setGalleryImage] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);

  const [homeContent, setHomeContent] = useState<Record<string, any>>({});
  const [homeVideo, setHomeVideo] = useState<File | null>(null);
  const [removeVideo, setRemoveVideo] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      setToken(localStorage.getItem("beonline_admin_token") || "");
    } catch {
      // localStorage may be unavailable in some preview environments.
    }
  }, []);

  async function request(path: string, options: RequestInit = {}) {
    const headers = new Headers(options.headers || {});

    if (token) headers.set("Authorization", `Bearer ${token}`);

    if (!(options.body instanceof FormData) && options.body) {
      headers.set("Content-Type", "application/json");
    }

    headers.set("Accept", "application/json");

    const response = await fetch(`${base}${path}`, {
      ...options,
      headers,
    });

    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      const validationErrors = json.errors
        ? Object.values(json.errors).flat().join(" ")
        : "";

      throw new Error(
        validationErrors || json.message || `Request failed (${response.status})`,
      );
    }

    return json;
  }

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  }

  function galleryImageUrl(item: RecordItem) {
    const image = item.image_url || item.image_path;

    if (!image) return "";

    if (/^https?:\/\//i.test(image)) return image;

    const origin = base.replace(/\/api\/?$/, "");
    const cleanPath = String(image).replace(/^\/+/, "");

    if (cleanPath.startsWith("storage/")) {
      return `${origin}/${cleanPath}`;
    }

    return `${origin}/storage/${cleanPath}`;
  }

  function existingTestimonialLogoUrl(item: RecordItem | null) {
    const value =
      item?.company_logo_url ||
      item?.logo_url ||
      item?.company_logo ||
      item?.logo_path;

    if (!value || typeof value !== "string") return "";
    if (/^(https?:|data:|blob:)/i.test(value)) return value;

    const origin = base.replace(/\/api\/?$/, "");
    const cleanPath = value.replace(/^\/+/, "");
    return cleanPath.startsWith("storage/")
      ? `${origin}/${cleanPath}`
      : `${origin}/storage/${cleanPath}`;
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch(`${base}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const json = await response.json().catch(() => ({}));

      if (!response.ok || !json.token) {
        throw new Error(json.message || "Unable to sign in.");
      }

      setToken(json.token);
      localStorage.setItem("beonline_admin_token", json.token);
      setPassword("");
      notify("Signed in successfully");
    } catch (e: any) {
      setError(e.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await request("/admin/logout", { method: "POST" });
    } catch {
      // Clear local session even if the logout endpoint is unavailable.
    }

    setToken("");
    localStorage.removeItem("beonline_admin_token");
    setData({});
    setSectors([]);
    setAllSectorOptions([]);
    setHomeContent({});
    setTab("Dashboard");
  }

  async function loadHomeContent() {
    setBusy(true);
    setError("");

    try {
      const response = await request("/admin/home-content");
      setHomeContent(response.data || {});
    } catch (e: any) {
      setError(e.message || "Could not load homepage content");
    } finally {
      setBusy(false);
    }
  }

  async function loadModule(name: ModuleKey = tab) {
    setBusy(true);
    setError("");

    try {
      if (name === "Homepage Content") {
        const response = await request("/admin/home-content");
        setHomeContent(response.data || {});
      }
       else if (name === "Gallery") {
        const query = buildQuery({
          search,
          category: galleryFilters.category,
          status: galleryFilters.status,
        });

        const response = await request(`/admin/gallery${query ? `?${query}` : ""}`);

        setData((current) => ({
          ...current,
          gallery: getRows(response),
        }));
      }
       else if (name === "News & Articles") {
        const response = await request("/admin/news");
        setData((current) => ({ ...current, news: response.data || [] }));
      } else if (name === "Projects") {
        const page = pagination.projects?.current_page || 1;

        const query = buildQuery({
          search,
          ...projectFilters,
          page,
          per_page: 20,
        });

        const response = await request(`/admin/projects?${query}`);

        setData((current) => ({
          ...current,
          projects: getRows(response),
        }));

        setPagination((current) => ({
          ...current,
          projects: getMeta(response),
        }));
      } else if (name === "Testimonials") {
        const page = pagination.testimonials?.current_page || 1;

        const query = buildQuery({
          search,
          ...testimonialFilters,
          page,
          per_page: 20,
        });

        const response = await request(`/admin/testimonials?${query}`);

        setData((current) => ({
          ...current,
          testimonials: getRows(response),
        }));

        setPagination((current) => ({
          ...current,
          testimonials: getMeta(response),
        }));
      } else if (name === "Clients & Sectors") {
        const clientPage = pagination.clients?.current_page || 1;
        const sectorPage = sectorPagination.current_page || 1;

        const clientQuery = buildQuery({
          search,
          ...clientFilters,
          page: clientPage,
          per_page: 20,
        });

        const sectorQuery = buildQuery({
          search,
          ...sectorFilters,
          page: sectorPage,
          per_page: 20,
        });

        const [clientResponse, sectorResponse, allSectorsResponse] = await Promise.all([
          request(`/admin/clients?${clientQuery}`),
          request(`/admin/client-sectors?${sectorQuery}`),
          request("/admin/client-sectors?per_page=1000"),
        ]);

        setData((current) => ({
          ...current,
          clients: getRows(clientResponse),
        }));

        setPagination((current) => ({
          ...current,
          clients: getMeta(clientResponse),
        }));

        setSectors(getRows(sectorResponse));
        setAllSectorOptions(getRows(allSectorsResponse));
        setSectorPagination(getMeta(sectorResponse));
      } else if (name === "Job Positions") {
        const response = await request(MODULES["Job Positions"].endpoint);

        setData((current) => ({
          ...current,
          jobPositions: getRows(response),
        }));
      } else if (name === "Partners" || name === "Services") {
        const key = name.toLowerCase();
        const response = await request(MODULES[name].endpoint);

        setData((current) => ({
          ...current,
          [key]: response.data || [],
        }));
      } else if (name === "Dashboard") {
        const [
          projects,
          testimonials,
          clients,
          news,
          partners,
          services,
          sectorResponse,
          gallery,
          jobVacancies,
        ] = await Promise.all([
          request("/admin/projects?per_page=100"),
          request("/admin/testimonials?per_page=100"),
          request("/admin/clients?per_page=100"),
          request("/admin/news"),
          request("/admin/partners"),
          request("/admin/services"),
          request("/admin/client-sectors?per_page=100"),
          request("/admin/gallery"),
          request("/admin/job-vacancies"),
        ]);

        setData({
          projects: getRows(projects),
          testimonials: getRows(testimonials),
          clients: getRows(clients),
          news: news.data || [],
          partners: partners.data || [],
          services: services.data || [],
          gallery: getRows(gallery),
          jobPositions: getRows(jobVacancies),
        });

        setSectors(getRows(sectorResponse));
      }
    } catch (e: any) {
      setError(e.message || "Could not load data");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!testimonialLogo) {
      setTestimonialLogoPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(testimonialLogo);
    setTestimonialLogoPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [testimonialLogo]);

  useEffect(() => {
    if (!token) return;

    if (
      [
        "Dashboard",
        "Projects",
        "Testimonials",
        "Clients & Sectors",
        "News & Articles",
        "Partners",
        "Job Positions",
        "Homepage Content",
        "Services",
        "Gallery",
      ].includes(tab)
    ) {
      loadModule(tab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    token,
    tab,
    base,
    search,
    projectFilters.category,
    projectFilters.status,
    projectFilters.year,
    testimonialFilters.sector,
    testimonialFilters.is_published,
    clientFilters.sector_id,
    clientFilters.is_published,
    sectorFilters.is_published,
    sectorFilters.has_clients,
    galleryFilters.category,
    galleryFilters.status,
    pagination.projects?.current_page,
    pagination.testimonials?.current_page,
    pagination.clients?.current_page,
    sectorPagination.current_page,
  ]);

  function resetPaginationForCurrentTab() {
    if (tab === "Projects") {
      setPagination((current) => ({
        ...current,
        projects: { ...EMPTY_META },
      }));
    }

    if (tab === "Testimonials") {
      setPagination((current) => ({
        ...current,
        testimonials: { ...EMPTY_META },
      }));
    }

    if (tab === "Clients & Sectors") {
      setPagination((current) => ({
        ...current,
        clients: { ...EMPTY_META },
      }));
      setSectorPagination({ ...EMPTY_META });
    }
  }

  function selectTab(name: ModuleKey) {
    setTab(name);
    setSearch("");
    setError("");
    setMenuOpen(false);
  }

  function openRecord(item: RecordItem | null = null) {
    setEditing(item);

    if (tab === "News & Articles") {
      setForm(
        item
          ? { ...item }
          : {
              title: "",
              slug: "",
              category: "Announcement",
              excerpt: "",
              content: "",
              status: "draft",
              is_featured: false,
              sort_order: 0,
              published_at: "",
            },
      );

      setNewsImage(null);
      setRemoveImage(false);
      setModal("news");
      return;
    }

    const fields = MODULES[tab]?.fields || [];
    const next: Record<string, any> = {};

    fields.forEach((field) => {
      next[field.key] =
        item?.[field.key] ??
        (field.type === "select" ? field.options?.[0] : "");
    });

    if (tab === "Job Positions") {
      next.employment_type = item?.employment_type ?? "Full-time";
      next.status = item?.status ?? "draft";
      next.display_order = item?.display_order ?? 0;
      next.application_deadline = item?.application_deadline
        ? String(item.application_deadline).slice(0, 10)
        : "";
    }

    setForm(next);
    setPartnerLogo(null);
    setServiceImage(null);
    setTestimonialLogo(null);
    setTestimonialLogoCleared(false);
    setModal("record");
  }

  function openGallery(item: RecordItem | null = null) {
    setEditing(item);

    setForm(
      item
        ? {
            title: item.title || "",
            caption: item.caption || "",
            category: item.category || "",
            alt_text: item.alt_text || "",
            status: item.status || "draft",
            display_order: item.display_order ?? 0,
            published_at: item.published_at || "",
          }
        : {
            title: "",
            caption: "",
            category: "",
            alt_text: "",
            status: "draft",
            display_order: 0,
            published_at: "",
          },
    );

    setGalleryImage(null);
    setModal("gallery");
  }

  async function saveGallery(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (!editing) {
        if (!galleryImage) {
          throw new Error("Please select an image before creating a Gallery item.");
        }

        const body = new FormData();

        body.append("title", String(form.title || ""));
        body.append("caption", String(form.caption || ""));
        body.append("category", String(form.category || ""));
        body.append("alt_text", String(form.alt_text || ""));
        body.append("status", String(form.status || "draft"));
        body.append("display_order", String(Number(form.display_order || 0)));

        if (form.published_at) {
          body.append("published_at", String(form.published_at));
        }

        body.append("image", galleryImage);

        await request("/admin/gallery", {
          method: "POST",
          body,
        });
      } else {
        const payload = {
          title: form.title,
          caption: form.caption,
          category: form.category,
          alt_text: form.alt_text,
          status: form.status,
          display_order: Number(form.display_order || 0),
          published_at: form.published_at || null,
        };

        await request(`/admin/gallery/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });

        if (galleryImage) {
          const body = new FormData();
          body.append("image", galleryImage);

          await request(`/admin/gallery/${editing.id}/image`, {
            method: "POST",
            body,
          });
        }
      }

      setModal("");
      setGalleryImage(null);
      notify(editing ? "Gallery item updated" : "Gallery item created");
      await loadModule("Gallery");
    } catch (e: any) {
      setError(e.message || "Could not save Gallery item");
    } finally {
      setBusy(false);
    }
  }

  function openSector(item: RecordItem | null = null) {
    setEditing(item);

    setForm(
      item
        ? { ...item }
        : {
            name: "",
            description: "",
            is_published: true,
            sort_order: 0,
          },
    );

    setModal("sector");
  }

  async function saveGeneric(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const endpoint =
        tab === "Clients & Sectors"
          ? "/admin/clients"
          : MODULES[tab].endpoint;

      const payload: any = { ...form };

      if (tab === "Job Positions") {
        payload.slug = String(payload.slug || "").trim() || null;
        payload.application_deadline = payload.application_deadline || null;
        payload.display_order = Number(payload.display_order || 0);
      }

      if ("is_published" in payload) {
        payload.is_published =
          payload.is_published === true || payload.is_published === "true";
      }

      if ("is_featured" in payload) {
        payload.is_featured =
          payload.is_featured === true || payload.is_featured === "true";
      }

      let saved: any;

      if (tab === "Testimonials") {
        // Laravel's method spoofing makes multipart updates work consistently
        // across PHP/Laravel versions. The browser sets the multipart boundary.
        const body = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            body.append(key, typeof value === "boolean" ? (value ? "1" : "0") : String(value));
          }
        });

        if (testimonialLogo) body.append("logo", testimonialLogo, testimonialLogo.name);
        if (testimonialLogoCleared) body.append("remove_logo", "1");

        if (editing) {
          body.append("_method", "PUT");
          saved = await request(`${endpoint}/${editing.id}`, {
            method: "POST",
            body,
          });
        } else {
          saved = await request(endpoint, {
            method: "POST",
            body,
          });
        }
      } else if (editing) {
        saved = await request(`${endpoint}/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        saved = await request(endpoint, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      const savedId = saved.data?.id || editing?.id;

      if (tab === "Partners" && partnerLogo && savedId) {
        const body = new FormData();
        body.append("logo", partnerLogo);
        await request(`/admin/partners/${savedId}/logo`, {
          method: "POST",
          body,
        });
      }

      if (tab === "Services" && serviceImage && savedId) {
        const body = new FormData();
        body.append("image", serviceImage);
        await request(`/admin/services/${savedId}/image`, {
          method: "POST",
          body,
        });
      }

      // Do not announce success until Laravel has accepted the save request.
      setModal("");
      setTestimonialLogo(null);
      setTestimonialLogoCleared(false);
      notify(editing ? "Changes saved" : "Record created");
      await loadModule(tab);
    } catch (e: any) {
      setError(e.message || "Could not save record");
    } finally {
      setBusy(false);
    }
  }

  async function saveSector(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const payload = {
        ...form,
        is_published:
          form.is_published === true || form.is_published === "true",
      };

      const endpoint = "/admin/client-sectors";

      if (editing) {
        await request(`${endpoint}/${editing.id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await request(endpoint, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      setModal("");
      notify("Sector saved");
      await loadModule("Clients & Sectors");
    } catch (e: any) {
      setError(e.message || "Could not save sector");
    } finally {
      setBusy(false);
    }
  }

  async function saveNews(e: React.FormEvent) {
  e.preventDefault();
  setBusy(true);
  setError("");

  try {
    const body = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        key !== "is_featured" &&
        ![
          "image_url",
          "image_path",
          "id",
          "created_at",
          "updated_at",
        ].includes(key)
      ) {
        body.append(key, String(value));
      }
    });

    const isFeatured =
      form.is_featured === true ||
      form.is_featured === 1 ||
      form.is_featured === "1" ||
      form.is_featured === "true";

    body.append("is_featured", isFeatured ? "1" : "0");

    if (newsImage) body.append("image", newsImage);
    if (removeImage) body.append("remove_image", "1");

    const endpoint = editing
      ? `/admin/news/${editing.id}`
      : "/admin/news";

    await request(endpoint, {
      method: "POST",
      body,
    });

    setModal("");
    notify("News article saved");
    await loadModule("News & Articles");
  } catch (e: any) {
    setError(e.message || "Could not save article");
  } finally {
    setBusy(false);
  }
}

  async function saveHomeContent(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      await request("/admin/home-content", {
        method: "PUT",
        body: JSON.stringify(homeContent),
      });

      if (homeVideo) {
        const body = new FormData();
        body.append("video", homeVideo);

        await request("/admin/home-content/video", {
          method: "POST",
          body,
        });
      } else if (removeVideo) {
        await request("/admin/home-content/video", {
          method: "DELETE",
        });
      }

      notify("Homepage content saved");
      setHomeVideo(null);
      setRemoveVideo(false);
      await loadHomeContent();
    } catch (e: any) {
      setError(e.message || "Could not save homepage content");
    } finally {
      setBusy(false);
    }
  }

  async function removeItem(path: string, id: number) {
    if (!window.confirm("Delete this item permanently?")) return;

    setBusy(true);
    setError("");

    try {
      await request(`${path}/${id}`, { method: "DELETE" });
      notify("Item deleted");
      await loadModule(tab);
    } catch (e: any) {
      setError(e.message || "Delete failed");
    } finally {
      setBusy(false);
    }
  }

  const currentKey =
    tab === "News & Articles"
      ? "news"
      : tab === "Clients & Sectors"
        ? "clients"
        : tab === "Job Positions"
          ? "jobPositions"
          : tab.toLowerCase();

  const currentRows = data[currentKey] || [];

  const serverFilteredTabs = [
    "Projects",
    "Testimonials",
    "Clients & Sectors",
  ].includes(tab);

  const filtered = useMemo(
    () =>
      serverFilteredTabs
        ? currentRows
        : currentRows.filter((row) =>
            JSON.stringify(row).toLowerCase().includes(search.toLowerCase()),
          ),
    [currentRows, search, serverFilteredTabs],
  );

  const filteredGallery = useMemo(() => {
    const rows = data.gallery || [];

    return rows.filter((item) => {
      const matchesSearch = JSON.stringify(item)
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        !galleryFilters.category ||
        String(item.category || "").toLowerCase() ===
          galleryFilters.category.toLowerCase();

      const matchesStatus =
        !galleryFilters.status || item.status === galleryFilters.status;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [data.gallery, search, galleryFilters.category, galleryFilters.status]);

  const galleryCategories = useMemo(
    () =>
      Array.from(
        new Set(
          (data.gallery || [])
            .map((item) => String(item.category || "").trim())
            .filter(Boolean),
        ),
      ),
    [data.gallery],
  );

  const totalProjects = data.projects?.length ?? 0;
  const totalClients = data.clients?.length ?? 0;
  const totalTestimonials = data.testimonials?.length ?? 0;
  const totalNews =
    data.news?.filter((item) => item.status === "published").length ?? 0;

  if (!token) {
    return (
      <div className="bo-login" style={style}>
        <style>{styles}</style>

        <form className="bo-login-card" onSubmit={login}>
          <div className="bo-brand" style={{ padding: 0, border: 0 }}>
            <div className="bo-brand-mark">B</div>
            <div>
              <strong>BeOnline</strong>
              <small>ADMINISTRATION</small>
            </div>
          </div>

          <h1>Welcome back</h1>
          <p>Sign in to manage your BeOnline website content and submissions.</p>

          {error && (
            <div className="bo-alert">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="bo-field">
            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="bo-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="bo-btn" disabled={busy}>
            <LockKeyhole size={15} />
            {busy ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  const isKnown = [
    "Projects",
    "Testimonials",
    "Clients & Sectors",
    "News & Articles",
    "Partners",
    "Services",
    "Job Positions",
  ].includes(tab);

  const modulePath =
    tab === "Clients & Sectors"
      ? "/admin/clients"
      : MODULES[tab]?.endpoint;

  const updateHomeField = (key: string, value: any) => {
    setHomeContent((current) => ({
      ...current,
      [key]: value,
    }));
  };

  return (
    <div className="bo-admin" style={style}>
      <style>{styles}</style>

      <aside className={`bo-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="bo-brand">
          <div className="bo-brand-mark">B</div>
          <div>
            <strong>BeOnline</strong>
            <small>ADMINISTRATION</small>
          </div>
        </div>

        {NAV.map((group) => (
          <div key={group.label}>
            <div className="bo-nav-label">{group.label}</div>
            {group.items.map((item: any) => (
              <button
                key={item.name}
                className={`bo-nav ${(item.name === "Media" ? tab === "News & Articles" || tab === "Gallery" : tab === item.name) ? "active" : ""}`}
                onClick={() => item.name === "Media" ? selectTab("News & Articles") : selectTab(item.name)}
              >
                <Icon icon={item.icon} />
                {item.name}
              </button>
            ))}
          </div>
        ))}

        <div className="bo-side-foot">
          BeOnline ICT Solutions PLC
          <br />
          Website Management
        </div>
      </aside>

      <main className="bo-main">
        <header className="bo-top">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              className="bo-icon-btn bo-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={17} />
            </button>
            <div className="bo-crumb">
              Workspace / <strong>{tab}</strong>
            </div>
          </div>

          <div className="bo-user">
            <div className="bo-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Website Admin</small>
            </div>
            <button className="bo-icon-btn" title="Log out" onClick={logout}>
              <LogOut size={15} />
            </button>
          </div>
        </header>

        <section className="bo-content">
          {error && (
            <div className="bo-alert">
              <AlertCircle size={16} />
              <span>{error}</span>
              <button className="bo-icon-btn" onClick={() => setError("")}>
                <X size={13} />
              </button>
            </div>
          )}

          {/* DASHBOARD */}
          {tab === "Dashboard" && (
            <>
              <div className="bo-heading">
                <div>
                  <h1>Welcome back, Admin</h1>
                  <p>Here's what's happening with your BeOnline website.</p>
                </div>
                <button
                  className="bo-btn secondary"
                  onClick={() => loadModule("Dashboard")}
                >
                  <RefreshCw size={14} />
                  Refresh data
                </button>
              </div>

              <div className="bo-grid">
                {[
                  ["Projects", totalProjects, FolderKanban],
                  ["Published news", totalNews, Newspaper],
                  ["Client organizations", totalClients, Building2],
                  ["Testimonials", totalTestimonials, MessageSquareQuote],
                  ["Partners", data.partners?.length || 0, Handshake],
                  ["Services", data.services?.length || 0, Settings],
                  ["Gallery items", data.gallery?.length || 0, Images],
                  ["Job vacancies", data.jobPositions?.length || 0, BriefcaseBusiness],
                ].map(([label, count, I]: any) => (
                  <div className="bo-card bo-stat" key={label}>
                    <div>
                      <span>{label}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="bo-stat-icon">
                      <Icon icon={I} size={20} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bo-panel">
                <div className="bo-panel-head">
                  <h3>Quick management</h3>
                </div>
                <div className="bo-quick">
                  <button
                    className="bo-btn"
                    onClick={() => {
                      setTab("News & Articles");
                      setEditing(null);
                      setForm({
                        title: "",
                        slug: "",
                        category: "Announcement",
                        excerpt: "",
                        content: "",
                        status: "draft",
                        is_featured: false,
                        sort_order: 0,
                        published_at: "",
                      });
                      setNewsImage(null);
                      setModal("news");
                    }}
                  >
                    <Plus size={15} />
                    Create news
                  </button>
                  <button className="bo-btn secondary" onClick={() => selectTab("Partners")}>Manage partners</button>
                  <button className="bo-btn secondary" onClick={() => selectTab("Services")}>Manage services</button>
                  <button className="bo-btn secondary" onClick={() => selectTab("Gallery")}>Manage gallery</button>
                  <button className="bo-btn secondary" onClick={() => selectTab("Homepage Content")}>Edit homepage</button>
                  <button className="bo-btn secondary" onClick={() => selectTab("Projects")}>Manage projects</button>
                </div>
              </div>

              <div className="bo-panel">
                <div className="bo-panel-head">
                  <h3>Recent projects</h3>
                  <button className="bo-btn secondary" onClick={() => selectTab("Projects")}>View all</button>
                </div>
                <DataTable
                  columns={[
                    { key: "title", label: "Project" },
                    { key: "client", label: "Client" },
                    { key: "status", label: "Status" },
                  ]}
                  rows={(data.projects || []).slice(0, 5)}
                />
              </div>
            </>
          )}

          {/* HOMEPAGE CONTENT */}
          {tab === "Homepage Content" && (
            <>
              <div className="bo-heading">
                <div>
                  <h1>Homepage Content</h1>
                  <p>Edit the text, calls to action, statistics, and video shown on the homepage.</p>
                </div>
                <button className="bo-btn secondary" onClick={loadHomeContent}>
                  <RefreshCw size={14} />
                  Reload content
                </button>
              </div>

              <form onSubmit={saveHomeContent}>
                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Hero section</h3></div>
                  <div className="bo-form" style={{ padding: 20 }}>
                    <Field label="Main heading" full>
                      <input value={homeContent.hero_title || ""} onChange={(e) => updateHomeField("hero_title", e.target.value)} />
                    </Field>
                    <Field label="Subtitle" full>
                      <textarea value={homeContent.hero_subtitle || ""} onChange={(e) => updateHomeField("hero_subtitle", e.target.value)} />
                    </Field>
                    <Field label="Description" full>
                      <textarea value={homeContent.hero_description || ""} onChange={(e) => updateHomeField("hero_description", e.target.value)} />
                    </Field>
                    <Field label="Primary button text">
                      <input value={homeContent.primary_cta_text || ""} onChange={(e) => updateHomeField("primary_cta_text", e.target.value)} />
                    </Field>
                    <Field label="Primary button link">
                      <input value={homeContent.primary_cta_url || ""} onChange={(e) => updateHomeField("primary_cta_url", e.target.value)} />
                    </Field>
                    <Field label="Secondary button text">
                      <input value={homeContent.secondary_cta_text || ""} onChange={(e) => updateHomeField("secondary_cta_text", e.target.value)} />
                    </Field>
                    <Field label="Secondary button link">
                      <input value={homeContent.secondary_cta_url || ""} onChange={(e) => updateHomeField("secondary_cta_url", e.target.value)} />
                    </Field>
                  </div>
                </div>

                <div className="bo-panel">
                  <div className="bo-panel-head">
                    <h3>Homepage video</h3>
                    <Video size={18} color={C.blue} />
                  </div>
                  <div style={{ padding: 20 }}>
                    {homeContent.video_url && (
                      <div style={{ marginBottom: 15 }}>
                        <div className="bo-hint">Current homepage video</div>
                        <video
                          src={homeContent.video_url}
                          controls
                          style={{ width: "100%", maxWidth: 550, maxHeight: 260, borderRadius: 9, marginTop: 8, background: "#102E49" }}
                        />
                      </div>
                    )}
                    <Field label="Upload or replace homepage video" full>
                      <input type="file" accept="video/mp4,video/webm,video/ogg" onChange={(e) => setHomeVideo(e.target.files?.[0] || null)} />
                      <span className="bo-hint">Recommended: MP4 or WebM. The Laravel backend should validate the maximum upload size.</span>
                    </Field>
                    {homeContent.video_url && (
                      <label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 14, fontSize: 12 }}>
                        <input type="checkbox" checked={removeVideo} onChange={(e) => setRemoveVideo(e.target.checked)} />
                        Remove current homepage video
                      </label>
                    )}
                  </div>
                </div>

                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Homepage statistics</h3></div>
                  <div className="bo-form" style={{ padding: 20 }}>
                    <Field label="Projects statistic">
                      <input value={homeContent.stat_projects || ""} onChange={(e) => updateHomeField("stat_projects", e.target.value)} placeholder="100+" />
                    </Field>
                    <Field label="Years of experience statistic">
                      <input value={homeContent.stat_years || ""} onChange={(e) => updateHomeField("stat_years", e.target.value)} placeholder="15+" />
                    </Field>
                    <Field label="Partners statistic">
                      <input value={homeContent.stat_partners || ""} onChange={(e) => updateHomeField("stat_partners", e.target.value)} placeholder="10+" />
                    </Field>
                    <Field label="Statistics section heading">
                      <input value={homeContent.stats_heading || ""} onChange={(e) => updateHomeField("stats_heading", e.target.value)} />
                    </Field>
                  </div>
                </div>

                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Additional homepage content</h3></div>
                  <div className="bo-form" style={{ padding: 20 }}>
                    <Field label="About section heading" full>
                      <input value={homeContent.about_title || ""} onChange={(e) => updateHomeField("about_title", e.target.value)} />
                    </Field>
                    <Field label="About section text" full>
                      <textarea value={homeContent.about_description || ""} onChange={(e) => updateHomeField("about_description", e.target.value)} />
                    </Field>
                    <Field label="Services section heading">
                      <input value={homeContent.services_title || ""} onChange={(e) => updateHomeField("services_title", e.target.value)} />
                    </Field>
                    <Field label="Services section subtitle">
                      <input value={homeContent.services_subtitle || ""} onChange={(e) => updateHomeField("services_subtitle", e.target.value)} />
                    </Field>
                    <Field label="Partners section heading">
                      <input value={homeContent.partners_title || ""} onChange={(e) => updateHomeField("partners_title", e.target.value)} />
                    </Field>
                    <Field label="Partners section subtitle">
                      <input value={homeContent.partners_subtitle || ""} onChange={(e) => updateHomeField("partners_subtitle", e.target.value)} />
                    </Field>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 25 }}>
                  <button className="bo-btn" disabled={busy}>{busy ? "Saving..." : "Save homepage content"}</button>
                </div>
              </form>
            </>
          )}

          {/* GALLERY MANAGEMENT */}
          {tab === "Gallery" && (
            <>
              <div className="bo-heading">
                <div>
                  <h1>Gallery</h1>
                  <p>Upload, organize, publish, and manage images displayed in the BeOnline gallery.</p>
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <div className="bo-media-switch" role="group" aria-label="Choose media type">
                    <button className="active" onClick={() => { selectTab("Gallery"); }}>Gallery</button>
                    <button onClick={() => { selectTab("News & Articles"); }}>News</button>
                  </div>
                  <button className="bo-btn secondary" onClick={() => loadModule("Gallery")}>
                    <RefreshCw size={14} />
                    Refresh
                  </button>
                  <button className="bo-btn" onClick={() => openGallery()}>
                    <Plus size={15} />
                    Add gallery image
                  </button>
                </div>
              </div>

              <div className="bo-grid">
                {[
                  ["Total images", data.gallery?.length || 0, Images],
                  ["Published", data.gallery?.filter((item) => item.status === "published").length || 0, Eye],
                  ["Drafts", data.gallery?.filter((item) => item.status === "draft").length || 0, Pencil],
                  ["Categories", galleryCategories.length, FolderKanban],
                ].map(([label, count, I]: any) => (
                  <div className="bo-card bo-stat" key={label}>
                    <div>
                      <span>{label}</span>
                      <strong>{count}</strong>
                    </div>
                    <div className="bo-stat-icon">
                      <Icon icon={I} size={20} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bo-panel">
                <div className="bo-gallery-toolbar">
                  <Field label="Category">
                    <select
                      value={galleryFilters.category}
                      onChange={(e) =>
                        setGalleryFilters((current) => ({
                          ...current,
                          category: e.target.value,
                        }))
                      }
                    >
                      <option value="">All categories</option>
                      {galleryCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Publication status">
                    <select
                      value={galleryFilters.status}
                      onChange={(e) =>
                        setGalleryFilters((current) => ({
                          ...current,
                          status: e.target.value,
                        }))
                      }
                    >
                      <option value="">All statuses</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </Field>

                  <div className="bo-search">
                    <Search size={14} />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search gallery..."
                    />
                  </div>

                  <button
                    className="bo-btn secondary"
                    onClick={() => {
                      setGalleryFilters({ category: "", status: "" });
                      setSearch("");
                    }}
                  >
                    Clear filters
                  </button>
                </div>

                {filteredGallery.length ? (
                  <div className="bo-gallery-grid">
                    {filteredGallery.map((item) => {
                      const imageUrl = galleryImageUrl(item);

                      return (
                        <article className="bo-gallery-card" key={item.id}>
                          {imageUrl ? (
                            <img
                              className="bo-gallery-image"
                              src={imageUrl}
                              alt={item.alt_text || item.title || "Gallery image"}
                            />
                          ) : (
                            <div className="bo-gallery-placeholder">
                              <Images size={32} />
                            </div>
                          )}

                          <div className="bo-gallery-body">
                            <div className="bo-gallery-meta">
                              <span className="bo-badge">{item.category || "Uncategorized"}</span>
                              <span className={`bo-badge ${badgeClass(item.status)}`}>
                                {item.status || "draft"}
                              </span>
                            </div>

                            <h3>{item.title}</h3>
                            <p>{item.caption || "No caption provided."}</p>

                            <div className="bo-gallery-actions">
                              <button
                                className="bo-btn secondary"
                                style={{ flex: 1 }}
                                onClick={() => openGallery(item)}
                              >
                                <Pencil size={13} />
                                Edit
                              </button>
                              {imageUrl && (
                                <button
                                  className="bo-icon-btn"
                                  title="Open image"
                                  onClick={() => window.open(imageUrl, "_blank", "noopener,noreferrer")}
                                >
                                  <Eye size={14} />
                                </button>
                              )}
                              <button
                                className="bo-icon-btn"
                                title="Delete image"
                                onClick={() => removeItem("/admin/gallery", item.id)}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bo-empty">
                    <Images size={30} style={{ marginBottom: 10 }} />
                    <div>No gallery images found.</div>
                    <div style={{ marginTop: 7 }}>Add your first image or adjust your filters.</div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* CRUD MODULES */}
          {isKnown && (
            <>
              <div className="bo-heading">
                <div>
                  <h1>{tab === "News & Articles" ? "News & Articles" : MODULES[tab]?.title || tab}</h1>
                  <p>
                    {tab === "News & Articles"
                      ? "Create, edit and publish company news and announcements."
                      : MODULES[tab]?.subtitle}
                  </p>
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  {tab === "News & Articles" && (
                    <div className="bo-media-switch" role="group" aria-label="Choose media type">
                      <button className="active" onClick={() => { selectTab("News & Articles"); }}>News</button>
                      <button onClick={() => { selectTab("Gallery"); }}>Gallery</button>
                    </div>
                  )}
                  {tab === "Clients & Sectors" && (
                    <button className="bo-btn secondary" onClick={() => openSector()}>
                      <Plus size={15} />
                      Add sector
                    </button>
                  )}
                  <button className="bo-btn" onClick={() => openRecord()}>
                    <Plus size={15} />
                    {tab === "News & Articles"
                      ? "Create article"
                      : tab === "Projects"
                        ? "Add project"
                        : tab === "Testimonials"
                          ? "Add testimonial"
                          : tab === "Partners"
                            ? "Add partner"
                            : tab === "Services"
                              ? "Add service"
                              : tab === "Job Positions"
                                ? "Add vacancy"
                                : "Add organization"}
                  </button>
                </div>
              </div>

              {tab === "Services" && (
                <div className="bo-panel">
                  <div className="bo-panel-head">
                    <h3>Current service pages</h3>
                    <span className="bo-hint">Initial service page names</span>
                  </div>
                  <div style={{ padding: 20, display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {SERVICES_DEFAULT.map((service) => (
                      <span className="bo-badge" key={service}>{service}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* CLIENT SECTORS */}
              {tab === "Clients & Sectors" && (
                <div className="bo-panel">
                  <div className="bo-panel-head">
                    <h3>Client sectors ({sectorPagination.total})</h3>
                    <span className="bo-hint">Manage sector names and descriptions</span>
                  </div>

                  <div className="bo-filter-bar">
                    <Field label="Publication status">
                      <select
                        value={sectorFilters.is_published}
                        onChange={(e) => {
                          setSectorFilters((current) => ({ ...current, is_published: e.target.value }));
                          setSectorPagination({ ...EMPTY_META });
                        }}
                      >
                        <option value="">All statuses</option>
                        <option value="true">Published</option>
                        <option value="false">Unpublished</option>
                      </select>
                    </Field>

                    <Field label="Organizations">
                      <select
                        value={sectorFilters.has_clients}
                        onChange={(e) => {
                          setSectorFilters((current) => ({ ...current, has_clients: e.target.value }));
                          setSectorPagination({ ...EMPTY_META });
                        }}
                      >
                        <option value="">All sectors</option>
                        <option value="true">Has clients</option>
                        <option value="false">No clients</option>
                      </select>
                    </Field>
                  </div>

                  <DataTable
                    columns={[
                      { key: "name", label: "Sector" },
                      { key: "description", label: "Description" },
                      { key: "clients_count", label: "Organizations" },
                      { key: "is_published", label: "Published" },
                    ]}
                    rows={sectors}
                    actions={(row) => (
                      <div className="bo-actions">
                        <button className="bo-icon-btn" onClick={() => openSector(row)}>
                          <Pencil size={14} />
                        </button>
                        <button className="bo-icon-btn" onClick={() => removeItem("/admin/client-sectors", row.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  />
                  <Pagination
                    meta={sectorPagination}
                    onPageChange={(page) => setSectorPagination((current) => ({ ...current, current_page: page }))}
                  />
                </div>
              )}

              {/* FILTERS */}
              {tab === "Projects" && (
                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Filter projects</h3></div>
                  <div className="bo-filter-bar">
                    <Field label="Category">
                      <input
                        value={projectFilters.category}
                        placeholder="Enter category"
                        onChange={(e) => {
                          setProjectFilters((current) => ({ ...current, category: e.target.value }));
                          setPagination((current) => ({ ...current, projects: { ...EMPTY_META } }));
                        }}
                      />
                    </Field>
                    <Field label="Status">
                      <select
                        value={projectFilters.status}
                        onChange={(e) => {
                          setProjectFilters((current) => ({ ...current, status: e.target.value }));
                          setPagination((current) => ({ ...current, projects: { ...EMPTY_META } }));
                        }}
                      >
                        <option value="">All statuses</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                      </select>
                    </Field>
                    <Field label="Year">
                      <input
                        type="number"
                        value={projectFilters.year}
                        placeholder="e.g. 2026"
                        onChange={(e) => {
                          setProjectFilters((current) => ({ ...current, year: e.target.value }));
                          setPagination((current) => ({ ...current, projects: { ...EMPTY_META } }));
                        }}
                      />
                    </Field>
                    <button
                      className="bo-btn secondary"
                      onClick={() => {
                        setProjectFilters({ category: "", status: "", year: "" });
                        setSearch("");
                        setPagination((current) => ({ ...current, projects: { ...EMPTY_META } }));
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}

              {tab === "Testimonials" && (
                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Filter testimonials</h3></div>
                  <div className="bo-filter-bar">
                    <Field label="Sector">
                      <input
                        value={testimonialFilters.sector}
                        placeholder="Enter sector"
                        onChange={(e) => {
                          setTestimonialFilters((current) => ({ ...current, sector: e.target.value }));
                          setPagination((current) => ({ ...current, testimonials: { ...EMPTY_META } }));
                        }}
                      />
                    </Field>
                    <Field label="Publication status">
                      <select
                        value={testimonialFilters.is_published}
                        onChange={(e) => {
                          setTestimonialFilters((current) => ({ ...current, is_published: e.target.value }));
                          setPagination((current) => ({ ...current, testimonials: { ...EMPTY_META } }));
                        }}
                      >
                        <option value="">All statuses</option>
                        <option value="true">Published</option>
                        <option value="false">Unpublished</option>
                      </select>
                    </Field>
                    <button
                      className="bo-btn secondary"
                      onClick={() => {
                        setTestimonialFilters({ sector: "", is_published: "" });
                        setSearch("");
                        setPagination((current) => ({ ...current, testimonials: { ...EMPTY_META } }));
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}

              {tab === "Clients & Sectors" && (
                <div className="bo-panel">
                  <div className="bo-panel-head"><h3>Filter client organizations</h3></div>
                  <div className="bo-filter-bar">
                    <Field label="Sector">
                      <select
                        value={clientFilters.sector_id}
                        onChange={(e) => {
                          setClientFilters((current) => ({ ...current, sector_id: e.target.value }));
                          setPagination((current) => ({ ...current, clients: { ...EMPTY_META } }));
                        }}
                      >
                        <option value="">All sectors</option>
                        {sectors.map((sector) => (
                          <option key={sector.id} value={String(sector.id)}>
                            {sector.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Publication status">
                      <select
                        value={clientFilters.is_published}
                        onChange={(e) => {
                          setClientFilters((current) => ({ ...current, is_published: e.target.value }));
                          setPagination((current) => ({ ...current, clients: { ...EMPTY_META } }));
                        }}
                      >
                        <option value="">All statuses</option>
                        <option value="true">Published</option>
                        <option value="false">Unpublished</option>
                      </select>
                    </Field>
                    <button
                      className="bo-btn secondary"
                      onClick={() => {
                        setClientFilters({ sector_id: "", is_published: "" });
                        setSearch("");
                        setPagination((current) => ({ ...current, clients: { ...EMPTY_META } }));
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}

              {/* MAIN DATA TABLE */}
              <div className="bo-panel">
                <div className="bo-panel-head">
                  <h3>
                    {tab === "News & Articles"
                      ? "All articles"
                      : `All ${tab.toLowerCase()}`}{" "}
                    {serverFilteredTabs
                      ? `(${pagination[currentKey]?.total ?? filtered.length})`
                      : `(${filtered.length})`}
                  </h3>

                  <div className="bo-search">
                    <Search size={14} />
                    <input
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        resetPaginationForCurrentTab();
                      }}
                      placeholder="Search..."
                    />
                  </div>
                </div>

                {tab === "News & Articles" ? (
                  <DataTable
                    columns={[
                      { key: "title", label: "Article" },
                      { key: "category", label: "Category" },
                      { key: "status", label: "Status" },
                      { key: "is_featured", label: "Featured" },
                      { key: "published_at", label: "Published" },
                    ]}
                    rows={filtered}
                    actions={(row) => (
                      <div className="bo-actions">
                        <button className="bo-icon-btn" onClick={() => openRecord(row)}>
                          <Pencil size={14} />
                        </button>
                        <button className="bo-icon-btn" onClick={() => removeItem("/admin/news", row.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  />
                ) : (
                  <DataTable
                    columns={MODULES[tab].columns}
                    rows={filtered}
                    actions={(row) => (
                      <div className="bo-actions">
                        <button className="bo-icon-btn" onClick={() => openRecord(row)}>
                          <Pencil size={14} />
                        </button>
                        <button className="bo-icon-btn" onClick={() => removeItem(modulePath!, row.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  />
                )}

                {tab === "Projects" && (
                  <Pagination
                    meta={pagination.projects || EMPTY_META}
                    onPageChange={(page) => setPagination((current) => ({
                      ...current,
                      projects: { ...(current.projects || EMPTY_META), current_page: page },
                    }))}
                  />
                )}

                {tab === "Testimonials" && (
                  <Pagination
                    meta={pagination.testimonials || EMPTY_META}
                    onPageChange={(page) => setPagination((current) => ({
                      ...current,
                      testimonials: { ...(current.testimonials || EMPTY_META), current_page: page },
                    }))}
                  />
                )}

                {tab === "Clients & Sectors" && (
                  <Pagination
                    meta={pagination.clients || EMPTY_META}
                    onPageChange={(page) => setPagination((current) => ({
                      ...current,
                      clients: { ...(current.clients || EMPTY_META), current_page: page },
                    }))}
                  />
                )}
              </div>
            </>
          )}

          {/* FORM SUBMISSIONS: applications, contact messages, partner inquiries */}
          {(tab === "Applications" || tab === "Contact Messages" || tab === "Partner Inquiries") && (
            <SubmissionsView kind={tab} base={base} token={token} request={request} notify={notify} />
          )}

          {/* SUBMISSIONS / BACKEND PENDING */}
          {!isKnown &&
            tab !== "Dashboard" &&
            tab !== "Homepage Content" &&
            tab !== "Gallery" &&
            tab !== "Applications" &&
            tab !== "Contact Messages" &&
            tab !== "Partner Inquiries" && (
              <div className="bo-panel">
                <div className="bo-panel-head">
                  <h3>{tab}</h3>
                  <span className="bo-badge draft">Backend connection pending</span>
                </div>
                <div className="bo-empty" style={{ padding: 34 }}>
                  <AlertCircle size={25} style={{ marginBottom: 12 }} />
                  <div style={{ fontWeight: 700, color: C.navy, marginBottom: 7 }}>
                    This section needs its Laravel management endpoints.
                  </div>
                  <div style={{ maxWidth: 520, margin: "0 auto", lineHeight: 1.8 }}>
                    {tab === "Job Positions" && "This section will manage job vacancies, descriptions, requirements and publication status."}
                  </div>
                </div>
              </div>
            )}

          {busy && (
            <div style={{ color: C.muted, fontSize: 11, marginTop: 8 }}>
              Working…
            </div>
          )}
        </section>
      </main>

      {/* RECORD MODAL */}
      {modal && (
        <div
          className="bo-modal-bg"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal("");
          }}
        >
          <div className="bo-modal">
            <div className="bo-modal-head">
              <div>
                <h2>
                  {editing ? "Edit" : "Create"}{" "}
                  {modal === "news"
                    ? "news article"
                    : modal === "sector"
                      ? "client sector"
                      : modal === "gallery"
                        ? "gallery item"
                        : tab === "Projects"
                          ? "project"
                          : tab === "Testimonials"
                            ? "testimonial"
                            : tab === "Partners"
                              ? "partner"
                              : tab === "Services"
                                ? "service"
                                : tab === "Job Positions"
                                  ? "job vacancy"
                                  : "organization"}
                </h2>
                <p>Complete the fields below and save your changes.</p>
              </div>
              <button className="bo-icon-btn" onClick={() => setModal("")}>
                <X size={15} />
              </button>
            </div>

            {/* GALLERY FORM */}
            {modal === "gallery" && (
              <form onSubmit={saveGallery}>
                <div className="bo-form">
                  <Field label="Image title" full>
                    <input
                      required
                      maxLength={255}
                      value={form.title || ""}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="Enter a descriptive title"
                    />
                  </Field>

                  <Field label="Category">
                    <input
                      maxLength={100}
                      value={form.category || ""}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      placeholder="e.g. Projects, Events, Team"
                    />
                  </Field>

                  <Field label="Publication status">
                    <select
                      value={form.status || "draft"}
                      onChange={(e) => setForm({ ...form, status: e.target.value })}
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </Field>

                  <Field label="Caption" full>
                    <textarea
                      value={form.caption || ""}
                      onChange={(e) => setForm({ ...form, caption: e.target.value })}
                      placeholder="Add a short caption for this image"
                    />
                  </Field>

                  <Field label="Alternative text (accessibility)" full>
                    <input
                      maxLength={255}
                      value={form.alt_text || ""}
                      onChange={(e) => setForm({ ...form, alt_text: e.target.value })}
                      placeholder="Describe what the image shows"
                    />
                  </Field>

                  <Field label="Display order">
                    <input
                      type="number"
                      min="0"
                      value={form.display_order ?? 0}
                      onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })}
                    />
                  </Field>

                  <Field label={editing ? "Replace image (optional)" : "Gallery image"} full>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required={!editing}
                      onChange={(e) => setGalleryImage(e.target.files?.[0] || null)}
                    />
                    <span className="bo-hint">
                      JPG, JPEG, PNG, or WebP. Maximum file size: 5 MB.
                      {!editing && " An image is required to create a Gallery item."}
                    </span>

                    {editing && galleryImage && (
                      <div className="bo-hint">
                        New image selected: {galleryImage.name}
                      </div>
                    )}

                    {editing && !galleryImage && galleryImageUrl(editing) && (
                      <img
                        className="bo-gallery-preview"
                        src={galleryImageUrl(editing)}
                        alt={editing.alt_text || editing.title || "Current gallery image"}
                      />
                    )}

                    {galleryImage && (
                      <div className="bo-hint">
                        Selected file: {galleryImage.name} (
                        {(galleryImage.size / 1024 / 1024).toFixed(2)} MB)
                      </div>
                    )}
                  </Field>
                </div>

                <div className="bo-modal-actions">
                  <button
                    type="button"
                    className="bo-btn secondary"
                    onClick={() => {
                      setModal("");
                      setGalleryImage(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button className="bo-btn" disabled={busy}>
                    {busy
                      ? "Saving..."
                      : editing
                        ? "Save gallery changes"
                        : "Create gallery item"}
                  </button>
                </div>
              </form>
            )}

            {/* NEWS FORM */}
            {modal === "news" && (
              <form onSubmit={saveNews}>
                <div className="bo-form">
                  <Field label="Article title" full>
                    <input required value={form.title || ""} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                  </Field>
                  <Field label="URL slug">
                    <input value={form.slug || ""} placeholder="Auto-generated if blank" onChange={(e) => setForm({ ...form, slug: e.target.value })} />
                  </Field>
                  <Field label="Category">
                    <input value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                  </Field>
                  <Field label="Short description / excerpt" full>
                    <textarea value={form.excerpt || ""} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
                  </Field>
                  <Field label="Full article content" full>
                    <textarea required value={form.content || ""} onChange={(e) => setForm({ ...form, content: e.target.value })} style={{ minHeight: 170 }} />
                  </Field>
                  <Field label="Cover image (optional)" full>
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setNewsImage(e.target.files?.[0] || null)} />
                    {form.image_url && (
                      <small>
                        Current image:{" "}
                        <a href={form.image_url} target="_blank" rel="noreferrer">View image</a>
                      </small>
                    )}
                    {editing && (
                      <label style={{ display: "flex", gap: 7, alignItems: "center" }}>
                        <input type="checkbox" checked={removeImage} onChange={(e) => setRemoveImage(e.target.checked)} />
                        Remove current image
                      </label>
                    )}
                  </Field>
                  <Field label="Status">
                    <select value={form.status || "draft"} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </Field>
                  <Field label="Publication date">
                    <input
                      type="datetime-local"
                      value={form.published_at ? String(form.published_at).slice(0, 16) : ""}
                      onChange={(e) => setForm({ ...form, published_at: e.target.value })}
                    />
                  </Field>
                  <Field label="Display order">
                    <input type="number" value={form.sort_order ?? 0} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
                  </Field>
                  <Field label="Featured article">
                    <select value={String(!!form.is_featured)} onChange={(e) => setForm({ ...form, is_featured: e.target.value === "true" })}>
                      <option value="false">No</option>
                      <option value="true">Yes</option>
                    </select>
                  </Field>
                </div>
                <div className="bo-modal-actions">
                  <button type="button" className="bo-btn secondary" onClick={() => setModal("")}>Cancel</button>
                  <button className="bo-btn" disabled={busy}>Save article</button>
                </div>
              </form>
            )}

            {/* GENERIC RECORD FORM */}
            {modal === "record" && (
              <form onSubmit={saveGeneric}>
                <div className="bo-form">
                  {(MODULES[tab]?.fields || []).map((field) => (
                    <Field key={field.key} label={field.label} full={field.full}>
                      {field.type === "textarea" ? (
                        <textarea
                          required={field.required}
                          value={form[field.key] ?? ""}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        />
                      ) : field.type === "sector" ? (
                        <select
                          required={field.required}
                          value={String(form[field.key] ?? "")}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        >
                          <option value="">Select a sector</option>
                          {allSectorOptions.map((sector) => (
                            <option key={sector.id} value={String(sector.id)}>
                              {sector.name}
                            </option>
                          ))}
                        </select>
                      ) : field.type === "select" ? (
                        <select
                          required={field.required}
                          value={String(form[field.key] ?? "")}
                          onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        >
                          {field.options?.map((option) => (
                            <option key={option} value={option}>
                              {option === "true" ? "Yes" : option === "false" ? "No" : option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          required={field.required}
                          type={field.type || "text"}
                          value={form[field.key] ?? ""}
                          onChange={(e) => setForm({
                            ...form,
                            [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value,
                          })}
                        />
                      )}
                    </Field>
                  ))}

                  {tab === "Testimonials" && (
                    <Field label="Company Logo" full>
                      <div className="bo-testimonial-logo-upload">
                        {(testimonialLogoPreview ||
                          (!testimonialLogoCleared && existingTestimonialLogoUrl(editing))) && (
                          <div className="bo-testimonial-logo-preview">
                            <img
                              src={testimonialLogoPreview || existingTestimonialLogoUrl(editing)}
                              alt="Company logo preview"
                            />
                          </div>
                        )}
                        <div className="bo-testimonial-logo-meta">
                          <strong>
                            {testimonialLogo
                              ? testimonialLogo.name
                              : testimonialLogoCleared
                                ? "No company logo selected"
                                : existingTestimonialLogoUrl(editing)
                                  ? "Current company logo"
                                  : "No logo uploaded"}
                          </strong>
                          <span>Optional · PNG, JPG, JPEG, SVG or WEBP</span>
                        </div>
                        <div className="bo-testimonial-logo-actions">
                          <label className="bo-testimonial-logo-pick">
                            <Upload size={15} />
                            {testimonialLogoPreview || (!testimonialLogoCleared && existingTestimonialLogoUrl(editing))
                              ? "Replace logo"
                              : "Upload Company Logo"}
                            <input
                              type="file"
                              accept=".png,.jpg,.jpeg,.svg,.webp,image/png,image/jpeg,image/svg+xml,image/webp"
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                if (!file) return;
                                const allowed = /\.(png|jpe?g|svg|webp)$/i.test(file.name);
                                if (!allowed) {
                                  setError("Choose a PNG, JPG, JPEG, SVG or WEBP logo.");
                                  e.currentTarget.value = "";
                                  return;
                                }
                                if (file.size > 2 * 1024 * 1024) {
                                  setError("Company logos must be 2 MB or smaller.");
                                  e.currentTarget.value = "";
                                  return;
                                }
                                setError("");
                                setTestimonialLogo(file);
                                setTestimonialLogoCleared(false);
                              }}
                            />
                          </label>
                          {(testimonialLogoPreview || (!testimonialLogoCleared && existingTestimonialLogoUrl(editing))) && (
                            <button
                              type="button"
                              className="bo-btn secondary"
                              onClick={() => {
                                const hadSelectedFile = Boolean(testimonialLogo);
                                setTestimonialLogo(null);
                                setTestimonialLogoCleared(!hadSelectedFile);
                              }}
                            >
                              <X size={14} /> Remove
                            </button>
                          )}
                        </div>
                      </div>
                      <span className="bo-hint">
                        Select a logo to upload it with this testimonial. Maximum file size: 2 MB.
                      </span>
                    </Field>
                  )}

                  {tab === "Partners" && (
                    <Field label="Partner logo" full>
                      <input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml" onChange={(e) => setPartnerLogo(e.target.files?.[0] || null)} />
                      <span className="bo-hint">Save the partner first, then its logo will be uploaded.</span>
                      {form.logo_url && <img className="bo-preview" src={form.logo_url} alt="Current partner logo" />}
                    </Field>
                  )}

                  {tab === "Services" && (
                    <Field label="Service image" full>
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setServiceImage(e.target.files?.[0] || null)} />
                      <span className="bo-hint">Upload an image for this service page. Save the service first.</span>
                      {form.image_url && <img className="bo-preview" src={form.image_url} alt="Current service image" />}
                    </Field>
                  )}
                </div>
                <div className="bo-modal-actions">
                  <button type="button" className="bo-btn secondary" onClick={() => setModal("")}>Cancel</button>
                  <button className="bo-btn" disabled={busy}>Save changes</button>
                </div>
              </form>
            )}

            {/* CLIENT SECTOR FORM */}
            {modal === "sector" && (
              <form onSubmit={saveSector}>
                <div className="bo-form">
                  <Field label="Sector name" full>
                    <input required value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </Field>
                  <Field label="Description" full>
                    <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </Field>
                  <Field label="Published">
                    <select value={String(form.is_published !== false)} onChange={(e) => setForm({ ...form, is_published: e.target.value === "true" })}>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </Field>
                  <Field label="Display order">
                    <input type="number" value={form.sort_order ?? 0} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })} />
                  </Field>
                </div>
                <div className="bo-modal-actions">
                  <button type="button" className="bo-btn secondary" onClick={() => setModal("")}>Cancel</button>
                  <button className="bo-btn" disabled={busy}>Save sector</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {notice && (
        <div className="bo-notice">
          <CheckCircle2 size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 7 }} />
          {notice}
        </div>
      )}
    </div>
  );
}

BeOnlineAdmin.defaultProps = {
  apiBaseUrl: "https://api.beonlineict.com/api",
} as Partial<Props>;

addPropertyControls(BeOnlineAdmin, {
  apiBaseUrl: {
    type: ControlType.String,
    title: "API Base URL",
    defaultValue: "https://api.beonlineict.com/api",
  },
});