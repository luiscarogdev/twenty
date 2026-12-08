import { isNonEmptyString } from '@sniptt/guards';
import { matchRoutes } from 'react-router-dom';
import { AppPath } from 'twenty-shared/types';
import { isDefined } from 'twenty-shared/utils';

import { type WorkspaceRouteObject } from '@/app/routing/types/WorkspaceRouteObject';
import { getPanePathnames } from '@/pane-page/utils/getPanePathnames';

export const getPaneRecordIndexObjectNamePlurals = ({
  routeObjects,
  pathname,
}: {
  routeObjects: WorkspaceRouteObject[];
  pathname: string;
}): string[] =>
  Object.values(getPanePathnames(pathname)).flatMap((panePathname) => {
    if (!isDefined(panePathname)) {
      return [];
    }

    const routeMatch = matchRoutes(routeObjects, panePathname)?.at(-1);
    const objectNamePlural = routeMatch?.params.objectNamePlural;

    return routeMatch?.route.path === AppPath.RecordIndexPage &&
      isNonEmptyString(objectNamePlural)
      ? [objectNamePlural]
      : [];
  });
