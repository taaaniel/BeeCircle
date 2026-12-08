import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  EmptyState,
  ErrorState,
  FilterBar,
  MemberListItem,
  SearchField,
} from '../../../design-system/molecules';
import { ListLayout } from '../../../design-system/templates';
import { useMessages } from '../../../design-system/i18n';
import { useAppMessages } from '../../../shared/i18n';
import { usePermissions } from '../../../shared/permissions';
import { MEMBER_STATUSES, useMembers, type MemberStatus } from '../api';
import { Filters, PaginationRow, PlainList, RowLink } from '../components/members.styles';
import { LoadingRows } from '../components/LoadingRows';
import { memberPaths } from '../paths';

export const MEMBERS_PAGE_SIZE = 10;
const SEARCH_DELAY_MS = 300;

const isStatus = (value: string): value is MemberStatus =>
  (MEMBER_STATUSES as readonly string[]).includes(value);

/** Members register: search, status filter and page live in the URL (`q`, `status`, `page`). */
export function MembersListPage() {
  const { t } = useAppMessages();
  const { t: ds } = useMessages();
  const { can } = usePermissions();
  const [params, setParams] = useSearchParams();
  const search = params.get('q') ?? '';
  const status = params.getAll('status').filter(isStatus);
  const page = Math.max(1, Number(params.get('page')) || 1);
  const [searchInput, setSearchInput] = useState(search);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const query = useMembers({ search, status, page, pageSize: MEMBERS_PAGE_SIZE, sort: 'lastName' });

  /**
   * Writes URL params; a pending (debounced) search is applied right away, because React Router's
   * functional setter sees the params of the render it came from (a late timer would undo changes).
   */
  const update = (change: (next: URLSearchParams) => void, searchText = searchInput) => {
    clearTimeout(timer.current);
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (searchText.trim()) next.set('q', searchText.trim());
        else next.delete('q');
        next.delete('page');
        change(next);
        return next;
      },
      { replace: true },
    );
  };

  const changeSearch = (value: string) => {
    setSearchInput(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update(() => {}, value), SEARCH_DELAY_MS);
  };

  const changeStatus = (selected: MemberStatus[]) =>
    update((next) => {
      next.delete('status');
      selected.forEach((value) => next.append('status', value));
    });

  const clearFilters = () => {
    clearTimeout(timer.current);
    setSearchInput('');
    setParams({}, { replace: true });
  };

  // Page changes keep history entries (Back returns to the previous page).
  const changePage = (value: number) => {
    clearTimeout(timer.current);
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.set('page', String(value));
      return next;
    });
  };

  const data = query.data;
  const pageCount = data ? Math.ceil(data.totalCount / data.pageSize) : 0;
  const filtered = Boolean(search) || status.length > 0;

  let content;
  if (query.isPending) {
    content = <LoadingRows label={t.members.list.loading} />;
  } else if (query.isError) {
    content = <ErrorState onRetry={() => void query.refetch()} />;
  } else if (data && data.items.length === 0) {
    content = filtered ? (
      <EmptyState
        title={t.members.list.noResultsTitle}
        description={t.members.list.noResultsDescription}
        action={{ label: t.members.list.clearFilters, onClick: clearFilters }}
      />
    ) : (
      <EmptyState title={t.members.list.emptyTitle} description={t.members.list.emptyDescription} />
    );
  } else {
    content = (
      <PlainList aria-label={t.routes.members}>
        {data?.items.map((member) => (
          <li key={member.id}>
            <RowLink href={memberPaths.details(member.id)}>
              <MemberListItem
                name={`${member.firstName} ${member.lastName}`}
                status={member.status}
                role={member.isHonorary ? t.members.honorary : undefined}
                description={[
                  t.members.number(member.membershipNumber),
                  ...(member.hasAccount ? [] : [t.members.noAccount]),
                ].join(' · ')}
              />
            </RowLink>
          </li>
        ))}
      </PlainList>
    );
  }

  return (
    <ListLayout
      title={t.routes.members}
      description={data ? t.members.list.total(data.totalCount) : t.members.list.description}
      primaryAction={
        can('members.manage') && (
          <Button variant="contained" href={memberPaths.create}>
            {t.members.list.add}
          </Button>
        )
      }
      filters={
        <Filters>
          <SearchField
            value={searchInput}
            onChange={changeSearch}
            label={t.members.list.searchLabel}
            placeholder={t.members.list.searchPlaceholder}
          />
          <FilterBar
            label={t.members.list.filterLabel}
            options={MEMBER_STATUSES.map((value) => ({ value, label: ds.memberStatus[value] }))}
            selected={status}
            onChange={changeStatus}
          />
        </Filters>
      }
      pagination={
        pageCount > 1 && (
          <PaginationRow aria-label={t.members.list.pagination}>
            <Pagination count={pageCount} page={page} onChange={(_, value) => changePage(value)} />
          </PaginationRow>
        )
      }
    >
      {content}
    </ListLayout>
  );
}
