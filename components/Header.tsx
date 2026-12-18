import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/auth";
import CartIcon from "./CartIcon";
import Container from "./Container";
import FavoriteButton from "./FavoriteButton";
import HeaderMenu from "./HeaderMenu";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import SearchBar from "./SearchBar";

export default async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="storefront-header  py-5">
      <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="flex shrink-0 items-center gap-2.5 md:gap-0">
          <MobileMenu />
          <Logo />
        </div>
        <HeaderMenu />
        <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-2 text-sm sm:gap-x-4 xl:ml-0">
          {/* <SearchBar /> */}
          <CartIcon />
          {/* <FavoriteButton /> */}
          {user ? (
            <>
              {user.role === "ADMIN" && <Link href="/admin">Admin</Link>}
              <Link href="/orders">My Orders</Link>
              <form action={logout}>
                <button type="submit" className="underline">Sign out</button>
              </form>
            </>
          ) : (
            <Link href="/login">Sign in</Link>
          )}
        </div>
      </Container>
    </header>
  );
}
