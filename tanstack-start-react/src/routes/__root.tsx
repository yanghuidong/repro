import {
	createRootRouteWithContext,
	HeadContent,
	Outlet,
	Scripts,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';
import tailwindCss from '~/tailwind.css?url';

type RouterContext = object;

export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		meta: [
			{ charSet: 'UTF-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ title: 'Untitled' },
		],
		links: [{ rel: 'stylesheet', href: tailwindCss }],
	}),
	component: RootComponent,
	errorComponent: ErrorPage,
	notFoundComponent: NotFoundPage,
});

function RootComponent() {
	return (
		<RootDocument>
			<Outlet />
		</RootDocument>
	);
}

function RootDocument({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				<div id="root">
					<App>{children}</App>
				</div>
				<Scripts />
			</body>
		</html>
	);
}

function App({ children }: { children: ReactNode }) {
	return (
		<div>
			<header className="bg-amber-200">Header</header>
			<main>{children}</main>
		</div>
	);
}

function ErrorPage({ error }: { error: Error }) {
	return (
		<div>
			<pre>{error.message}</pre>
		</div>
	);
}

function NotFoundPage() {
	return <div>404</div>;
}
