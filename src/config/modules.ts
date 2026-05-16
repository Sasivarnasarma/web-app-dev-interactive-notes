import React, { lazy } from "react";
import type { SectionProps } from "../types";

const Dashboard = lazy(() => import("../pages/Dashboard"));
const Section1 = lazy(() => import("../pages/Section1"));
const Section2 = lazy(() => import("../pages/Section2"));
const Section3 = lazy(() => import("../pages/Section3"));
const Section4 = lazy(() => import("../pages/Section4"));
const Section5 = lazy(() => import("../pages/Section5"));
const Section6 = lazy(() => import("../pages/Section6"));
const Section7 = lazy(() => import("../pages/Section7"));
const Section8 = lazy(() => import("../pages/Section8"));
const Section9 = lazy(() => import("../pages/Section9"));
const Section10 = lazy(() => import("../pages/Section10"));
const Section11 = lazy(() => import("../pages/Section11"));
const Section12 = lazy(() => import("../pages/Section12"));
const Section13 = lazy(() => import("../pages/Section13"));
const Section14 = lazy(() => import("../pages/Section14"));
const Section15 = lazy(() => import("../pages/Section15"));
const Section16 = lazy(() => import("../pages/Section16"));
const Section17 = lazy(() => import("../pages/Section17"));
const Section18 = lazy(() => import("../pages/Section18"));
const Section19 = lazy(() => import("../pages/Section19"));
const Section20 = lazy(() => import("../pages/Section20"));

export type Module = {
  id: string;
  path: string;
  title: string;
  type: "notes" | "quiz";
  component?: React.ComponentType<SectionProps>;
};

export const COURSE_MODULES: Module[] = [
  { id: "home", path: "/", title: "Dashboard", type: "notes", component: Dashboard },
  { id: "sec-1", path: "/sec-1", title: "Web Fundamentals", type: "notes", component: Section1 },
  { id: "sec-2", path: "/sec-2", title: "HTML Fundamentals", type: "notes", component: Section2 },
  { id: "sec-3", path: "/sec-3", title: "CSS Fundamentals", type: "notes", component: Section3 },
  { id: "sec-4", path: "/sec-4", title: "JavaScript Core", type: "notes", component: Section4 },
  {
    id: "sec-5",
    path: "/sec-5",
    title: "Asynchronous JavaScript",
    type: "notes",
    component: Section5,
  },
  {
    id: "sec-6",
    path: "/sec-6",
    title: "TypeScript & Advanced JS",
    type: "notes",
    component: Section6,
  },
  {
    id: "sec-7",
    path: "/sec-7",
    title: "Node.js & Server-Side JavaScript",
    type: "notes",
    component: Section7,
  },
  { id: "sec-8", path: "/sec-8", title: "RESTful API Design", type: "notes", component: Section8 },
  { id: "sec-9", path: "/sec-9", title: "MVC Architecture", type: "notes", component: Section9 },
  {
    id: "sec-10",
    path: "/sec-10",
    title: "React Fundamentals",
    type: "notes",
    component: Section10,
  },
  {
    id: "sec-11",
    path: "/sec-11",
    title: "React Hooks & Lifecycle",
    type: "notes",
    component: Section11,
  },
  {
    id: "sec-12",
    path: "/sec-12",
    title: "React Context API",
    type: "notes",
    component: Section12,
  },
  {
    id: "sec-13",
    path: "/sec-13",
    title: "Web Security Fundamentals",
    type: "notes",
    component: Section13,
  },
  {
    id: "sec-14",
    path: "/sec-14",
    title: "JWT & Cookie Authentication",
    type: "notes",
    component: Section14,
  },
  {
    id: "sec-15",
    path: "/sec-15",
    title: "SEO & Web Analytics",
    type: "notes",
    component: Section15,
  },
  {
    id: "sec-16",
    path: "/sec-16",
    title: "Web Hosting & Performance",
    type: "notes",
    component: Section16,
  },
  {
    id: "sec-17",
    path: "/sec-17",
    title: "Virtualization & Containerization",
    type: "notes",
    component: Section17,
  },
  { id: "sec-18", path: "/sec-18", title: "Cloud Computing", type: "notes", component: Section18 },
  {
    id: "sec-19",
    path: "/sec-19",
    title: "Software Architecture Styles",
    type: "notes",
    component: Section19,
  },
  {
    id: "sec-20",
    path: "/sec-20",
    title: "Git & Version Control",
    type: "notes",
    component: Section20,
  },
];
