import { AppPath } from 'twenty-shared/types';

import { getPaneRecordIndexObjectNamePlurals } from '@/pane-page/utils/getPaneRecordIndexObjectNamePlurals';

const routeObjects = [
  { path: AppPath.RecordIndexPage },
  { path: AppPath.RecordShowPage },
  { path: '/objects/workflows' },
  { path: '/settings/objects/:objectNamePlural' },
];

describe('getPaneRecordIndexObjectNamePlurals', () => {
  it('returns the object of every pane that shows a record index page', () => {
    expect(
      getPaneRecordIndexObjectNamePlurals({
        routeObjects,
        pathname: '/objects/companies/split/objects/people',
      }),
    ).toEqual(['companies', 'people']);
    expect(
      getPaneRecordIndexObjectNamePlurals({
        routeObjects,
        pathname: '/object/company/1/split/objects/people',
      }),
    ).toEqual(['people']);
  });

  it('ignores routes that are not the record index route', () => {
    expect(
      getPaneRecordIndexObjectNamePlurals({
        routeObjects,
        pathname: '/objects/workflows',
      }),
    ).toEqual([]);
    expect(
      getPaneRecordIndexObjectNamePlurals({
        routeObjects,
        pathname: '/settings/objects/companies',
      }),
    ).toEqual([]);
  });
});
