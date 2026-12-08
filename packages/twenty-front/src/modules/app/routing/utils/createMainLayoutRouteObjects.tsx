import { SPLIT_VIEW_ROUTE_PATHS } from '@/app/routing/split-view/constants/SplitViewRoutePaths';
import { type WorkspaceRouteObject } from '@/app/routing/types/WorkspaceRouteObject';
import { getWorkspaceRouteObjectsForSurface } from '@/app/routing/utils/getWorkspaceRouteObjectsForSurface';
import { Panes } from '@/pane-page/components/Panes';

export const createMainLayoutRouteObjects = (
  workspaceRouteObjects: WorkspaceRouteObject[],
): WorkspaceRouteObject[] => [
  {
    // Panes renders no Outlet: the children only register their paths on the main router, and each pane matches its own full location
    element: <Panes />,
    children: [
      ...getWorkspaceRouteObjectsForSurface({
        routeObjects: workspaceRouteObjects,
        surface: 'main',
      }),
      ...Object.values(SPLIT_VIEW_ROUTE_PATHS).map((path) => ({
        path,
        element: null,
      })),
    ],
  },
];
