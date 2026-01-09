import { createFileRoute } from '@tanstack/solid-router';

export const Route = createFileRoute('/')({
	component: IndexPage,
});

function IndexPage() {
	return <div class="bg-cyan-200">Index Page</div>;
}
