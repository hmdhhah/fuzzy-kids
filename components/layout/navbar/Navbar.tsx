import Container from "@/components/Container";
import Logo from "@/components/Logo";
import { getCurrentUser } from "@/lib/auth";
import CartLink from "./CartLink";
import HeaderMenu from "./HeaderMenu";
import MobileMenu from "./MobileMenu";
import ProfileDropdown from "./ProfileDropdown";

export default async function Navbar() {
  const user = await getCurrentUser();
  const account = user ? { email: user.email, isAdmin: user.role === "ADMIN" } : null;

  return (
    <header className="storefront-header">
      <Container className="storefront-header-panel flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-6">
        <div className="storefront-header-brand flex shrink-0 items-center gap-2.5 md:gap-0">
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu />
        <div className="storefront-header-actions ml-auto flex shrink-0 items-center gap-1 sm:gap-2 xl:ml-0">
          <CartLink />
          <ProfileDropdown account={account} />
        </div>
      </Container>
    </header>
  );
}
