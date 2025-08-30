import { Briefcase, MapPin } from 'lucide-react';
import React from 'react'
import { useNavigate } from 'react-router';
import type { JobModel } from '~/store/models/JobModel';

const JobCardSimilar = ({ job }: { job: Partial<JobModel> }) => {
    const navigate = useNavigate();

    const handleOpenDetails = () => {
        navigate(`/jobs/${job.id}`);
    }

    return (
        <div className="w-full max-w-2xs rounded-2xl bg-gray-900 text-white p-5 shadow-lg">
            {/* Header */}
            <div className="flex items-center gap-4">
                {/* Logo */}
                <img
                    src={job.companyLogoUrl || "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"}
                    alt="Company Logo"
                    className="w-12 h-12 object-contain"
                />
                <div className="flex-1">
                    <h2 className="text-xl font-semibold cursor-pointer" onClick={handleOpenDetails}>{job?.title}</h2>
                    <div className="flex items-center gap-1 text-yellow-400 text-sm">
                        <span>⭐</span>
                        <span>{job.rating}</span>
                    </div>
                </div>
            </div>

            {/* Description */}
            <div>
                <h3 className="font-semibold mb-1">Description</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                    {job.jobDescription}
                </p>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-300 justify-between">
                <div className='flex gap-4'>
                    <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Briefcase size={16} />
                        <span>{job.employmentType}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobCardSimilar