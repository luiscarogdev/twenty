import { matchRoutes, type Params, type Path } from 'react-router-dom';

import { parseSplitViewPaneLocationsFromPath } from '@/app/routing/split-view/utils/parseSplitViewPaneLocationsFromPath';
import { type WorkspaceRouteObject } from '@/app/routing/types/WorkspaceRouteObject';

export const getFirstPaneRouteParams = ({
  routeObjects,
  location,
}: {
  routeObjects: WorkspaceRouteObject[];
  location: Path;
}): Params =>
  matchRoutes(
    routeObjects,
    parseSplitViewPaneLocationsFromPath(location)?.firstPaneLocation ??
      location,
  )?.at(-1)?.params ?? {};
