import { useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut, Menu, Search, Settings, User } from "lucide-react";
import useUI from "../hooks/useUI";
import useAuth from "../hooks/useAuth";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Dropdown, { DropdownDivider, DropdownItem, DropdownLabel } from "../components/ui/Dropdown";
import { LogoMark } from "../components/common/Logo";
import { primaryNav, secondaryNav } from "../routes/navigation";
import PATHS from "../routes/paths";
import useToast from "../hooks/useToast";

function useCurrentSectionLabel() {
  const { pathname } = useLocation();
  const match = [...primaryNav, ...secondaryNav].find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`),
  );
  return match?.label ?? "Student Buddy";
}

export default function Header() {
  const { openMobileNav } = useUI();
  const { user, logout } = useAuth();
  const sectionLabel = useCurrentSectionLabel();
  const navigate = useNavigate();
  const toast = useToast();
  const displayName = user?.fullName ?? "Account";

  const handleSignOut = () => {
    logout();
    toast.success("Signed out", "See you next session.");
    navigate(PATHS.login, { replace: true });
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <button
          type="button"
          onClick={openMobileNav}
          aria-label="Open navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink-muted transition-colors hover:border-coral-300 hover:text-ink lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <span className="lg:hidden">
          <LogoMark size="sm" />
        </span>

        <p className="hidden min-w-0 truncate text-h3 font-bold text-ink lg:block">
          {sectionLabel}
        </p>

        <div className="ml-auto hidden w-full max-w-xs md:block">
          <Input
            type="search"
            placeholder="Search problems, topics…"
            aria-label="Search"
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Notifications"
            className="hidden sm:inline-flex"
          >
            <Bell className="h-[18px] w-[18px]" />
          </Button>

          <Dropdown
            trigger={
              <button
                type="button"
                className="flex items-center gap-2.5 rounded-pill border border-line bg-card py-1 pl-1 pr-3 transition-colors hover:border-coral-300"
              >
                <Avatar size="sm" name={displayName} src={user?.avatar} />
                <span className="hidden max-w-28 truncate text-sm font-semibold text-ink sm:block">
                  {displayName}
                </span>
              </button>
            }
          >
            <DropdownLabel>{user?.email ?? "Not signed in"}</DropdownLabel>
            <DropdownItem icon={<User className="h-4 w-4" />} onClick={() => navigate(PATHS.profile)}>
              Profile
            </DropdownItem>
            <DropdownItem
              icon={<Settings className="h-4 w-4" />}
              onClick={() => navigate(PATHS.settings)}
            >
              Settings
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem danger icon={<LogOut className="h-4 w-4" />} onClick={handleSignOut}>
              Sign out
            </DropdownItem>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
