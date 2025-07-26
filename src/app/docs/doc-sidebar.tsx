'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const docsConfig = {
    sidebarNav: [
        {
            title: "Introduction",
            items: [
                { title: "Getting Started", href: "/docs/getting-started" },
                { title: "Theming", href: "/docs/theming" },
            ]
        },
        {
            title: "Components",
            items: [
                { title: "Button", href: "/docs/button" },
                { title: "Input", href: "/docs/input" },
                { title: "Sheet", href: "/docs/sheet" },
                { title: "Toast", href: "/docs/toast" },
            ]
        }
    ]
}


export function DocSidebar() {
    const pathname = usePathname();

    return (
        <div className="w-full">
            {docsConfig.sidebarNav.map((group, index) => (
                <div key={index} className={cn("pb-4", index !== 0 && "pt-4 border-t")}>
                    <h4 className="mb-2 rounded-md px-2 py-1 text-sm font-semibold font-headline">
                        {group.title}
                    </h4>
                    <div className="grid grid-flow-row auto-rows-max text-sm">
                        {group.items.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "group flex w-full items-center rounded-md border border-transparent px-2 py-2 hover:underline",
                                    pathname === item.href
                                        ? "font-medium text-foreground"
                                        : "text-muted-foreground"
                                )}
                            >
                                {item.title}
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
