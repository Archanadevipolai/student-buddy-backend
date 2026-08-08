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
import VerifyEmailPage from "../pages/auth/VerifyEmailPage";
import ProtectedRoute from "./ProtectedRoute";
import PublicOnlyRoute from "./PublicOnlyRoute";
import PATHS from "./paths";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        {/* Verification runs from an emailed link, so it stays reachable
            whether or not somebody is signed in. */}
        <Route path={PATHS.verifyEmail} element={<VerifyEmailPage />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path={PATHS.login} element={<LoginPage />} />
          <Route path={PATHS.register} element={<RegisterPage />} />
          <Route path={PATHS.forgotPassword} element={<ForgotPasswordPage />} />
          <Route path={PATHS.resetPassword} element={<ResetPasswordPage />} />
        </Route>
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/design-system" element={<DesignSystemPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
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
        </Route>
      </Route>

      <Route path={PATHS.notFound} element={<NotFoundPage />} />
    </Routes>
  );
}
