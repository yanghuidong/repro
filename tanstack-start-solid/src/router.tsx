import { createRouter, ErrorComponent } from '@tanstack/solid-router';
import { routeTree } from '~/routeTree.gen';

export const getRouter = () => {
	const router = createRouter({
		routeTree,
		context: {},
		scrollRestoration: true,
		defaultErrorComponent: ({ error }) => <ErrorComponent error={error} />,
	});

	return router;
};
