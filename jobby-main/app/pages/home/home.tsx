import React from 'react'
import { useNavigate } from 'react-router';
import Button from '~/components/common/button';

function OverviewHome() {
    const navigate = useNavigate();

    const handleFindJobsClick = () => {
        navigate("/jobs");
    }
    return (
        <main>
            <div className='h-[calc(100vh-50px)] flex w-full bg-[url(/home-sm-bg.png)] md:bg-[url(/home-lg-bg.png)] bg-left bg-cover p-4 md:p-24'>
                <div className="flex flex-col max-w-xl h-100 w-full">
                    <h2 className="text-4xl md:text-6xl font-semibold capitalize leading-relaxed md:leading-normal">
                        find the job that fits your life
                    </h2>
                    <p className="text-lg md:text-xl mt-8 font-medium">
                        Millions of people are searching for jobs, salary information, company reviews. Find the job that fits your abilities and potential.
                    </p>
                    <Button onClick={handleFindJobsClick} className="w-fit mt-8 rounded-lg">
                        Find Jobs
                    </Button>
                </div>
            </div>
        </main>
    )
}

export { OverviewHome };