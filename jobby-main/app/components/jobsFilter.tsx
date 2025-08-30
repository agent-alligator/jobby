import React from 'react'
import { observer } from 'mobx-react'
import jobStore from '~/store/jobStore';
import jwtStore from '~/store/jwtStore';

const EMP_TYPE_CONFIG = [
    { label: 'Full Time', value: 'FULLTIME' },
    { label: 'Part Time', value: 'PARTTIME' },
    { label: 'Freelance', value: 'FREELANCE' },
    { label: 'Internship', value: 'INTERNSHIP' },
]

const PACKAGE_CONFIG = [
    { label: '10 LPA and above', value: 10 },
    { label: '20 LPA and above', value: 20 },
    { label: '30 LPA and above', value: 30 },
    { label: '40 LPA and above', value: 40 },
];

const JobsFilter = observer(() => {
    const jobsStore = jobStore;
    const jwtToken = jwtStore.jwtToken;

    const isChecked = (value: string) => {
        return !!jobsStore.empType.includes(value);
    }

    const handleEmployementTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (e.target.checked) {
            jobsStore.addEmploymentType(value);
        } else {
            jobsStore.removeEmploymentType(value);
        }
        jobsStore.fetchJobs(jwtToken!!); // Re-fetch jobs after filter change
    }

    const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        jobsStore.setMinimumPackage(Number(value));
        jobsStore.fetchJobs();
    }
    return (
        <div className="w-full bg-black text-white p-4 rounded-lg space-y-6">
            <div>
                <hr className="border-gray-700 mb-3" />
                <h3 className="font-semibold mb-3">Type of Employment</h3>
                <div className="space-y-2 text-sm">
                    {EMP_TYPE_CONFIG.map(({ label, value }) => (
                        <label className="flex items-center gap-2" key={value}>
                            <input type="checkbox" value={value} checked={isChecked(value)} onChange={handleEmployementTypeChange} className="form-checkbox h-4 w-4" />
                            {label}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <hr className="border-gray-700 mb-3" />
                <h3 className="font-semibold mb-3">Salary Range</h3>
                <div className="space-y-2 text-sm">
                    {PACKAGE_CONFIG.map(({ label, value }) => (
                        <label className="flex items-center gap-2" key={value}>
                            <input
                                type="radio"
                                name="salary"
                                value={value}
                                onChange={handleSalaryChange}
                                checked={jobsStore.minPackage === value}
                                className="form-radio h-4 w-4"
                            />
                            {label}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    )
})

export default JobsFilter