import { useEffect } from "react";
import type { Route } from "./+types/jobDetails";
import { observer } from "mobx-react";
import jobStore from "~/store/jobStore";
import { JobModel } from "~/store/models/JobModel";
import Loader from "~/components/common/loader";
import JobDetailCard from "~/components/jobDetailCard";
import JobCardSimilar from "~/components/common/jobCardSimilar";
import Button from "~/components/common/button";


const JobDetails = observer(({ params }: Route.ComponentProps) => {
    const { id } = params;
    const jobsStore = jobStore;
    const currentJob = jobsStore.jobs[id];

    const getNewJobDetails = async () => {
        const job = new JobModel({ id });
        await job.getJobDetail();
        jobsStore.addJob(job);
    };

    useEffect(() => {
        if (!currentJob?.lifeAtCompany) {
            getNewJobDetails();
        }
    }, [currentJob?.id])

    console.log("JobDetail Screen:", jobStore.jobs[id]);

    if (!currentJob || currentJob?.isLoading) {
        return (
            <div className="w-full p-6 rounded-lg flex flex-col h-[80vh] justify-center items-center">
                <Loader />
            </div>
        )
    }

    if (currentJob?.error) {
        return (
            <div className='flex flex-col items-center gap-6 mt-12'>
                <img className='w-2/5 h-auto aspect-sqaure' src="/failure-img.png" />
                <h3 className="capitalize text-3xl font-bold">oops! something went wrong</h3>
                <p className='text-gray-500 text-lg'>We cannot seem to find the page you are looking for.</p>
                <Button onClick={() => currentJob.getJobDetail()}>Retry</Button>
            </div>
        )
    }
    return (
        <div className="w-full px-6 py-12 flex flex-col items-center">
            <div className="max-w-7xl">
                <JobDetailCard job={currentJob} />
                <h3 className="text-2xl font-bold mt-12"> Similar Jobs </h3>
                <div className="mt-8 flex-row gap-6 flex flex-wrap">
                    {currentJob.similarJobs?.map((job, index) => {
                        return (
                            <JobCardSimilar key={index} job={job} />
                        )
                    })}
                </div>
            </div>
        </div>
    )
});

export default JobDetails