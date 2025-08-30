import Profile from '../../components/profile';
import JobsList from '../../components/jobsList';
import JobsFilter from '~/components/jobsFilter';
import JobsSearch from '~/components/jobsSearch';

function JobsView() {
    return (
        <main className="md:grid md:grid-cols-12 md:p-12 p-6 gap-8 flex flex-col">
            <div className="block md:hidden"> <JobsSearch className="max-w-none"/></div>
            <aside className="md:col-span-3 flex flex-col gap-6">
                <Profile />
                <JobsFilter />
            </aside>
            <div className="md:col-span-9 flex flex-col gap-8">
                <JobsSearch className="hidden md:flex" />
                <JobsList />
            </div>
        </main>
    );
}

export { JobsView };