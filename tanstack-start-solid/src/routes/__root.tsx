import {
	createRootRouteWithContext,
	type ErrorComponentProps,
	HeadContent,
	type NotFoundRouteProps,
	Outlet,
	Scripts,
} from '@tanstack/solid-router';
import type { ParentProps } from 'solid-js';
import { HydrationScript } from 'solid-js/web';
import tailwindCss from '~/tailwind.css?url';

type RouterContext = object;

export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		meta: [
			{ charset: 'UTF-8' },
			{ name: 'viewport', content: 'width=device-width,initial-scale=1' },
			{ title: 'Untitled' },
		],
		links: [{ rel: 'stylesheet', href: tailwindCss }],
	}),
	component: RootComponent,
	shellComponent: RootShell,
	errorComponent: ErrorPage,
	notFoundComponent: NotFoundPage,
});

function RootShell(props: ParentProps) {
	return (
		<html lang="en">
			<head>
				<HydrationScript />
			</head>
			<body>
				<HeadContent />

				{props.children}

				<Scripts />
			</body>
		</html>
	);
}

function RootComponent() {
	return (
		<App>
			<Outlet />
		</App>
	);
}

const App = (props: ParentProps) => {
	return (
		<div>
			<header class="bg-amber-200">Header</header>
			<main>{props.children}</main>
		</div>
	);
};

function ErrorPage(props: ErrorComponentProps) {
	return (
		<div>
			<pre>{props.error.message}</pre>
		</div>
	);
}

function NotFoundPage(_props: NotFoundRouteProps) {
	return <div>404</div>;
}
