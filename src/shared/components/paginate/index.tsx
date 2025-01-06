import React from 'react';
import ReactPaginate from 'react-paginate';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './paginate.module.scss';

interface Props {
    className?: string;
    onChangePage?: (page: number) => void;
    initialPage?: number;
    forcePage?: number;
    pageCount: number;
}

export const Paginate: React.FC<Props> = ({
    className,
    initialPage = 1,
    forcePage,
    onChangePage,
    pageCount,
}) => {
    const [t] = useDefTranslation();

    const handlePageClick = (selectedItem: { selected: number }) => {
        onChangePage?.(selectedItem.selected + 1);
    };

    return (
        <div className={clsx(css.root, className)}>
            <ReactPaginate
                previousLabel={t('pagination.prev')}
                nextLabel={t('pagination.next')}
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                forcePage={forcePage !== undefined ? forcePage - 1 : undefined}
                renderOnZeroPageCount={null}
                marginPagesDisplayed={1}
                pageCount={pageCount}
                initialPage={initialPage - 1}
                breakClassName={css.pag_break}
                breakLinkClassName={css.pag_breakLink}
                containerClassName={css.pag_container}
                nextClassName={css.pag_next}
                nextLinkClassName={css.pag_nextLink}
                previousClassName={css.pag_prev}
                previousLinkClassName={css.pag_prevLink}
                pageClassName={css.pag_page}
                pageLinkClassName={css.pag_pageLink}
                activeClassName={css.pag_active}
                disabledClassName={css.pag_disabled}
                className={css.pag}
            />
        </div>
    );
};
