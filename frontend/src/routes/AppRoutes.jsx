import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardPage from "../pages/DashboardPage";
import ProblemsPage from "../pages/ProblemsPage";
import ProblemDetailPage from "../pages/ProblemDetailPage";
import RevisionPage from "../pages/RevisionPage";
import AiMentorPage from "../pages/AiMentorPage";
import AnalyticsPage from "../pages/AnalyticsPage";
import ProfilePage from "../pages/ProfilePage";
import SettingsPage from "../pages/SettingsPage";
import DesignSystemPage from "../pages/DesignSystemPage";
import NotFoundPage from "../pages/NotFoundPage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import PATHS from "./paths";

/**
 * Route tree for the app shell.
 * Phase 1 wraps the AppLayout branch in <ProtectedRoute /> once /api/auth
 * login is connected.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path={PATHS.login} element={<LoginPage />} />
        <Route path={PATHS.register} element={<RegisterPage />} />
        <Route path={PATHS.forgotPassword} element={<ForgotPasswordPage />} />
        <Route path={PATHS.resetPassword} element={<ResetPasswordPage />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path={PATHS.root} element={<Navigate to={PATHS.dashboard} replace />} />
        <Route path={PATHS.dashboard} element={<DashboardPage />} />
        <Route path={PATHS.problems} element={<ProblemsPage />} />
        <Route path={PATHS.problemDetail} element={<ProblemDetailPage />} />
        <Route path={PATHS.revision} element={<RevisionPage />} />
        <Route path={PATHS.aiMentor} element={<AiMentorPage />} />
        <Route path={PATHS.analytics} element={<AnalyticsPage />} />
        <Route path={PATHS.profile} element={<ProfilePage />} />
        <Route path={PATHS.settings} element={<SettingsPage />} />
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Route>

      <Route path={PATHS.notFound} element={<NotFoundPage />} />
    </Routes>
  );
}
