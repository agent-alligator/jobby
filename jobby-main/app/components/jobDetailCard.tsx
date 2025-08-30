import {
    MapPin,
    Star,
    Briefcase,
    Send
} from "lucide-react";
import type { JobModel } from '~/store/models/JobModel';

const JobDetailCard = ({ job }: { job: JobModel }) => {
    return (
        <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img
                        src={job.companyLogoUrl}
                        className="h-10"
                        alt="Company Logo"
                    />
                    <div>
                        <h2 className="text-lg font-semibold">{job?.title}</h2>
                        <div className="flex items-center text-yellow-400 text-sm">
                            <Star className="w-4 h-4 mr-1 fill-yellow-400" /> {job.rating}
                        </div>
                    </div>
                </div>
            </div>

            {/* Location & Type */}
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
                <span className="text-lg font-semibold text-white">{job.packagePerAnnum}</span>

            </div>
            <hr className="my-4 border-gray-700" />

            {/* Description */}
            <div>
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Description</h3>
                    <span className="text-primary flex flex-row gap-1 items-center cursor-pointer">Visit <Send size={16}/></span>
                </div>
                <p className="mt-2 text-gray-300 text-sm leading-relaxed">
                    {job.jobDescription}
                </p>
            </div>

            {/* Skills */}
            <h3 className="text-lg font-semibold mt-6">Skills</h3>
            <div className="flex flex-wrap mt-4 gap-y-6">
                {job.skills?.map((skill, index) => (
                    <div className="md:basis-1/3 basis-1/2 " key={index}>
                        <div className='flex flex-row gap-3 items-center'>
                            <img className="text-blue-400 w-10 h-10" src={skill.imageUrl} />
                            <span className="mt-2 text-sm">{skill.name}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Life at Company */}
            <div className="mt-8">
                <h3 className="text-lg font-semibold">Life at Company</h3>
                <div className="mt-3 flex flex-col md:flex-row gap-4">
                    <p className="text-gray-300 text-sm leading-relaxed flex-1">
                        {job.lifeAtCompany?.description}
                    </p>
                    <img
                        src={job.lifeAtCompany?.imageUrl}
                        alt="Office"
                        className="w-full md:w-60 h-auto aspect-square object-cover rounded-lg"
                    />
                </div>
            </div>
        </div>
    )
}

export default JobDetailCard