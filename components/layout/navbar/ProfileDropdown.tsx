"use client";

import { Menu } from "@base-ui/react/menu";
import { LayoutDashboard, LogIn, LogOut, Package, UserPlus, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { logout } from "@/app/actions/auth";
import { loginHref } from "@/lib/auth-navigation";
import styles from "./ProfileDropdown.module.css";

type Account = {
  email: string;
  isAdmin: boolean;
};

function ProfileLink({ href, icon: Icon, label }: { href: string; icon: LucideIcon; label: string }) {
  return (
    <Menu.LinkItem closeOnClick className={styles.item} render={<Link href={href} />}>
      <Icon aria-hidden="true" size={16} />
      {label}
    </Menu.LinkItem>
  );
}

export default function ProfileDropdown({ account }: { account: Account | null }) {
  const signOutForm = useRef<HTMLFormElement>(null);

  return (
    <Menu.Root modal={false}>
      {account && <form ref={signOutForm} action={logout} hidden />}
      <Menu.Trigger className={styles.trigger} aria-label="Account menu">
        <UserRound aria-hidden="true" size={22} />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner
          align="end"
          side="bottom"
          sideOffset={8}
          collisionPadding={12}
          positionMethod="fixed"
          className={styles.positioner}
        >
          <Menu.Popup className={styles.popup}>
            {account ? (
              <Menu.Group>
                <Menu.GroupLabel className={styles.email} title={account.email}>
                  {account.email}
                </Menu.GroupLabel>
                <Menu.Separator className={styles.separator} />
                <ProfileLink href="/orders" icon={Package} label="My Orders" />
                {account.isAdmin && (
                  <ProfileLink href="/admin" icon={LayoutDashboard} label="Admin Dashboard" />
                )}
                <Menu.Item
                  className={styles.item}
                  nativeButton
                  render={<button type="button" />}
                  onClick={() => signOutForm.current?.requestSubmit()}
                >
                  <LogOut aria-hidden="true" size={16} />
                  Sign Out
                </Menu.Item>
              </Menu.Group>
            ) : (
              <>
                <ProfileLink href={loginHref({})} icon={LogIn} label="Sign In" />
                <ProfileLink href={loginHref({ mode: "signup" })} icon={UserPlus} label="Sign Up" />
              </>
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
