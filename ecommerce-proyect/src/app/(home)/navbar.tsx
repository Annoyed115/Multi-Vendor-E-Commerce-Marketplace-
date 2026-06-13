"use client";

import Link from "next/link";
import { Poppins } from "next/font/google";
import { usePathname } from "next/dist/client/components/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";



const poppins = Poppins({
    subsets: ["latin"],
    weight: ["700"],
});

interface NavbarItemProps {
    href: string;
    children: React.ReactNode;
    IsActive?: boolean;
}

const NavbarItem = ({
    href,
    children,
    IsActive,
}: NavbarItemProps) => {
    return (
        <Button
        asChild
        variant="outline"
        className={cn(
            "bg-transparent hover:bg-transparent rounded-full hover:border-primary border-transparent px-3.5 text-lg", 
            IsActive && "bg-black text-white hover:bg-black hover:text-white"
        )}
        >
            <Link href={href}>
            {children}
            </Link>
        </Button>
    );
};

const navbarItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
];

export const Navbar = () => {

    const pathname = usePathname();
    

    return (
        <nav className="h-20 flex border-b justify-between font-medium bg-white">
            <Link href="/" className="pl-6 flex items-center">
                <span className={cn("text-5xl font-semibold", poppins.className)}>
                    Chewroad
                </span>
            </Link>

            <div className="items-center gap-4 hidden lg:flex">
                {navbarItems.map((item) => (
                    <NavbarItem key={item.href} href={item.href} IsActive={pathname === item.href}>
                        {item.label}
                    </NavbarItem>
                ))}
            </div>
        </nav>
    );
};