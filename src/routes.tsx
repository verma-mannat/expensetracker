import React, { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import RouteLoader from "./components/Loading/RouteLoader";

const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Transactions = lazy(() => import("./pages/Transactions/Transactions"));
const Analytics = lazy(() => import("./pages/Analytics/Analytics"));
const Budgets = lazy(() => import("./pages/Budgets/Budgets"));
const Reports = lazy(() => import("./pages/Reports/Reports"));
const Calendar = lazy(() => import("./pages/Calendar/Calendar"));
const Goals = lazy(() => import("./pages/Goals/Goals"));
const Settings = lazy(() => import("./pages/Settings/Settings"));
const Profile = lazy(() => import("./pages/Profile/Profile"));
const Achievements = lazy(() => import("./pages/Achievements/Achievements"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Suspense fallback={<RouteLoader />}><Dashboard /></Suspense> },
      { path: "transactions", element: <Suspense fallback={<RouteLoader />}><Transactions /></Suspense> },
      { path: "analytics", element: <Suspense fallback={<RouteLoader />}><Analytics /></Suspense> },
      { path: "budgets", element: <Suspense fallback={<RouteLoader />}><Budgets /></Suspense> },
      { path: "reports", element: <Suspense fallback={<RouteLoader />}><Reports /></Suspense> },
      { path: "calendar", element: <Suspense fallback={<RouteLoader />}><Calendar /></Suspense> },
      { path: "goals", element: <Suspense fallback={<RouteLoader />}><Goals /></Suspense> },
      { path: "settings", element: <Suspense fallback={<RouteLoader />}><Settings /></Suspense> },
      { path: "profile", element: <Suspense fallback={<RouteLoader />}><Profile /></Suspense> },
      { path: "achievements", element: <Suspense fallback={<RouteLoader />}><Achievements /></Suspense> },
    ],
  },
]);