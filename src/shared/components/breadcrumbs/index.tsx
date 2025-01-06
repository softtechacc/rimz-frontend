import React from "react";
import css from "./breadcrumbs.module.scss";
import clsx from "clsx";
import Link from "next/link";

interface Link {
    name: string;
    href?: string;
}

interface Props {
    links: Link[];
    className?: string;
}

export const Breadcrumbs: React.FC<Props> = ({ links, className }) => {
    return (
        <div className={clsx(css.root, className)}>
            {links.map((link, id) => (
                <Link 
                    className={css.link}
                    href={link.href || {}}
                    key={link.name}
                    prefetch={false}
                >
                    {link.name}
                    {id !== (links.length - 1) && (
                        <span>/</span>
                    )}
                </Link>
            ))}
        </div>
    );
};