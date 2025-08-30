import { Search, X as Clear } from 'lucide-react'
import { observer } from 'mobx-react';
import React from 'react'
import jobStore from '~/store/jobStore';

const JobsSearch = observer(({ className }: { className?: string }) => {
    const jobsStore = jobStore;

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        jobsStore.setSearchQuery(e.target.value);
    }

    const handleButtonClick = () => {
        jobsStore.fetchJobs();
    }

    const handleClearSearch = () => {
        jobsStore.setSearchQuery('');
    }


    return (

        <div className={`relative border w-full max-w-96 rounded-sm flex overflow-hidden ${className}`}>
            <input
                name="search"
                type="text"
                value={jobStore.searchQuery}
                placeholder="Search"
                className="min-w-0 grow shrink py-2 px-6 pr-7 active:border-0 focus:border-0 focus:outline-none"
                onChange={handleSearchChange}
            />
            {
                jobStore.searchQuery && <div className='absolute h-full right-14 flex items-center cursor-pointer' onClick={handleClearSearch}>
                    <Clear size={16} />
                </div>
            }
            <button className="flex items-center justify-center px-3 bg-gray-800" onClick={handleButtonClick}>
                <Search size={20} />
            </button>
        </div>
    );
});

export default JobsSearch