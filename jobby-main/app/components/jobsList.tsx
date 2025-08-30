import { observer } from 'mobx-react';
import React, { useEffect } from 'react'
import Button from '~/components/common/button';
import JobCard from '~/components/common/jobCard';
import Loader from '~/components/common/loader';
import jobStore from '~/store/jobStore'

const JobsList = observer(function () {
    const jobsStore = jobStore;

    useEffect(() => {
        if (jobStore.jobs && Object.keys(jobStore.jobs).length === 0) {
            jobsStore.fetchJobs();
        }
    }, []);


    if (jobStore.loading) {
        return <div className="w-full p-6 rounded-lg flex flex-col aspect-[16/9] justify-center items-center">
            <Loader />
        </div>
    }

    if (jobStore.error) {
        console.error("Error fetching jobs:", jobStore.error);
        return (
            <div className='flex flex-col items-center gap-6'>
                <img className='w-4/5 h-auto aspect-sqaure' src="/failure-img.png" />
                <h3 className="capitalize text-3xl font-bold">oops! something went wrong</h3>
                <p className='text-gray-500 text-lg'>We cannot seem to find the page you are looking for.</p>
                <Button onClick={() => jobsStore.fetchJobs()}>Retry</Button>
            </div>
        )
    }

    if (Object.keys(jobsStore.jobs).length === 0) {
        return (
            <div className='flex flex-col items-center gap-6'>
                <img className='w-4/5 h-auto aspect-sqaure' src="/no-jobs-img.png" />
                <h3 className="capitalize text-3xl font-bold">No Jobs Found</h3>
                <p className='text-gray-500 text-lg'>We could not find any jobs. Try other filters.</p>
            </div>
        );
    }

    return (
        <div className='flex flex-col gap-6'>
            {Object.entries(jobsStore.jobs).map(([key, job]) => (
                <JobCard key={key} job={job} />
            ))}
        </div>
    )
});

export default JobsList