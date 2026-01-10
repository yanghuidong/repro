import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
	component: IndexPage,
});

function IndexPage() {
	return <div className="bg-cyan-200">Index Page</div>;
}
