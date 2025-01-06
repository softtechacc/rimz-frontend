import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import css from './accordeon.module.scss';
import { useRouter } from 'next/router';

/* Children */

enum DisplayNames {
    BUTTON = 'ACCORDEON_BUTTON',
    CONTENT = 'ACCORDEON_CONTENT',
}

interface SubChildren {
    children: React.ReactNode;
}

const Button: React.FC<SubChildren> = ({ children }) => {
    return children;
};

const Content: React.FC<SubChildren> = ({ children }) => {
    return children;
};

Button.displayName = DisplayNames.BUTTON;
Content.displayName = DisplayNames.CONTENT;

/* Accordeon */

type AccordeonChildrenProps = {
    active: boolean;
};

type AccordeonChildren =
    | ((props: AccordeonChildrenProps) => React.ReactNode)
    | React.ReactNode;

interface AccordeonProps {
    children: AccordeonChildren;
    initialOpen?: boolean;
    closeOnClickOut?: boolean;
    id?: string;
    smooth?: boolean;
    disabled?: boolean;
    className?: string;
}

const Accordeon: React.FC<AccordeonProps> = ({
    id,
    children,
    initialOpen = false,
    smooth = false,
    disabled = false,
    closeOnClickOut = false,
    className,
}) => {
    const [active, setActive] = useState(initialOpen);
    const contentRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const rootRef = useClickOutside(() => closeOnClickOut && setActive(false));

    const toggle = () => {
        if (disabled === false) {
            setActive(!active);
        }
    };

    useEffect(() => {
        if (smooth && contentRef.current) {
            const el = contentRef.current;
            el.style.height = `${active ? el.scrollHeight : 0}px`;
        }
    });

    useEffect(() => {
        const anchor = router.asPath.split("#").pop();
        if(id && anchor === id) {
            setActive(true);
        }
    }, [id, router])

    const childrenArray = React.Children.toArray(
        typeof children === 'function'
            ? (children({ active }) as any).props.children
            : children
    );

    const button = childrenArray.find(
        (child: any) =>
            child.type && child.type.displayName === DisplayNames.BUTTON
    );
    const content = childrenArray.find(
        (child: any) =>
            child.type && child.type.displayName === DisplayNames.CONTENT
    );

    return (
        <div
            className={clsx(
                css.accordeon,
                disabled && css.accordeon_disabled,
                smooth && css.accordeon_smooth,
                className
            )}
            id={id}
            ref={rootRef}
        >
            <div className={css.button} onClick={toggle}>
                {button}
            </div>
            {((!smooth && active) || smooth) && (
                <div className={css.content} ref={contentRef}>
                    {content}
                </div>
            )}
        </div>
    );
};

export default Object.assign(Accordeon, { Button, Content });
