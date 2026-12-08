import { act, render } from '@testing-library/react';

import { PanePageLeaveCleanupEffect } from '@/app/effect-components/PanePageLeaveCleanupEffect';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { recordIndexRecordIdsByGroupComponentFamilyState } from '@/object-record/record-index/states/recordIndexRecordIdsByGroupComponentFamilyState';
import { NO_RECORD_GROUP_FAMILY_KEY } from '@/object-record/record-index/states/selectors/recordIndexAllRecordIdsComponentSelector';
import { isRecordSelectedComponentFamilyState } from '@/object-record/record-selection/states/isRecordSelectedComponentFamilyState';
import { getRecordIndexIdFromObjectNamePluralAndViewId } from '@/object-record/utils/getRecordIndexIdFromObjectNamePluralAndViewId';
import { panePageHistoryState } from '@/pane-page/states/panePageHistoryState';
import { type PanePageHistoryEntry } from '@/pane-page/types/PanePageHistoryEntry';
import { jotaiStore } from '@/ui/utilities/state/jotai/jotaiStore';
import { getJestMetadataAndApolloMocksWrapper } from '~/testing/jest/getJestMetadataAndApolloMocksWrapper';

const VIEW_ID = 'companies-view-id';
const RECORD_ID = 'company-record-id';
const LIST_PANE_PAGE_ID = 'companies-list-pane-page-id';

const isRecordSelectedAtom = isRecordSelectedComponentFamilyState.atomFamily({
  instanceId: getRecordIndexIdFromObjectNamePluralAndViewId(
    'companies',
    VIEW_ID,
  ),
  familyKey: RECORD_ID,
});

const showPanePages = (
  panePageHistoryEntry: Pick<PanePageHistoryEntry, 'pathname' | 'panePageIds'>,
) =>
  act(() => {
    jotaiStore.set(panePageHistoryState.atom, {
      entries: [
        {
          locationKey: panePageHistoryEntry.pathname,
          search: '',
          hash: '',
          ...panePageHistoryEntry,
        },
      ],
      currentEntryIndex: 0,
    });
  });

const renderCompaniesListWithSelectedRecord = () => {
  const recordIndexId = getRecordIndexIdFromObjectNamePluralAndViewId(
    'companies',
    VIEW_ID,
  );

  render(
    <>
      <PanePageLeaveCleanupEffect panePosition="first" />
      <PanePageLeaveCleanupEffect panePosition="second" />
    </>,
    { wrapper: getJestMetadataAndApolloMocksWrapper({ apolloMocks: [] }) },
  );

  showPanePages({
    pathname: '/objects/companies',
    panePageIds: { first: LIST_PANE_PAGE_ID, second: null },
  });
  act(() => {
    jotaiStore.set(
      contextStoreCurrentViewIdComponentState.atomFamily({
        instanceId: LIST_PANE_PAGE_ID,
      }),
      VIEW_ID,
    );
    jotaiStore.set(
      recordIndexRecordIdsByGroupComponentFamilyState.atomFamily({
        instanceId: recordIndexId,
        familyKey: NO_RECORD_GROUP_FAMILY_KEY,
      }),
      [RECORD_ID],
    );
    jotaiStore.set(isRecordSelectedAtom, true);
  });
};

describe('PanePageLeaveCleanupEffect', () => {
  it('resets the selection of a list when its pane shows another page', () => {
    renderCompaniesListWithSelectedRecord();

    showPanePages({
      pathname: '/object/company/company-record-id',
      panePageIds: { first: 'record-pane-page-id', second: null },
    });

    expect(jotaiStore.get(isRecordSelectedAtom)).toBe(false);
  });

  it('keeps the selection of a list that stays displayed beside a new second pane', () => {
    renderCompaniesListWithSelectedRecord();

    showPanePages({
      pathname: '/objects/companies/split/object/company/company-record-id',
      panePageIds: {
        first: LIST_PANE_PAGE_ID,
        second: 'record-pane-page-id',
      },
    });

    expect(jotaiStore.get(isRecordSelectedAtom)).toBe(true);

    showPanePages({
      pathname: '/settings/profile',
      panePageIds: { first: 'settings-pane-page-id', second: null },
    });

    expect(jotaiStore.get(isRecordSelectedAtom)).toBe(false);
  });
});
