import JobCard from '#/components/job-card';
import { api } from '#/utils/api'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/jobs')({
  component: RouteComponent,
  loader: async () => {
    const response = await api.job.$get();
    const data = await response.json();
    return data;
  }
})

function RouteComponent() {
    const jobs = Route.useLoaderData().data;

    return (
        <div className="m-auto max-w-3xl mt-8">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold">Jop Application Tracker</h1>
                <Link to='/jobs/add'>
                    <button className="btn btn-primary btn-lg">Add Job</button>
                </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {jobs.map((job) => {
                    return <JobCard key={job.id} {...job} />
                })}
            </div>
        </div>
    )
}
