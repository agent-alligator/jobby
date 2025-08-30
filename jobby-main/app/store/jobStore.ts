import { makeAutoObservable, set } from "mobx";
import { apiEndpoints } from "~/config";
import { JobModel } from "./models/JobModel";
import jwtStore from "./jwtStore";

export class JobStore {
    loading: boolean = true;
    error: null | string = null;
    empType: string[] = [];
    minPackage: number = 0;
    searchQuery: string = '';
    jobs: Record<string, JobModel> = {};

    constructor() {
        makeAutoObservable(this);
    }

    addEmploymentType(type: string) {
        this.empType = [...this.empType, type];
    }
    removeEmploymentType(type: string) {
        this.empType = this.empType.filter(t => t !== type);
    }

    setMinimumPackage(packageValue: number) {
        this.minPackage = packageValue;
    }

    setLoading(value: boolean) {
        this.loading = value;
    }

    setError(error: string | null) {
        this.error = error;
    }

    setJobs(jobs: Record<string, JobModel>) {
        this.jobs = jobs;
    }

    setSearchQuery(query: string) {
        this.searchQuery = query;
    }

    addJob(job: JobModel) {
        this.jobs[job.id] = job;
    }

    async fetchJobs(jwtToken: string = '') {
        const jwt = jwtToken || jwtStore.jwtToken;
        this.setLoading(true);
        this.setError(null);

        // employment_type=FULLTIME,PARTTIME&minimum_package=1000000&search=

        const params = new URLSearchParams({
            employment_type: this.empType.join(','),
            minimum_package: (this.minPackage * 100000).toString(),
            search: this.searchQuery
        });

        try {
            const res = await fetch(`${apiEndpoints.jobs}?${params.toString()}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwt}`
                }
            });

            if (!res.ok) {
                throw new Error("Failed to fetch jobs");
            }

            const apiRes = await res.json();


            apiRes.jobs.forEach((job: any) => {
                console.log("JobModel", this.jobs[job.id]);
                if (this.jobs[job.id]) {
                    this.jobs[job.id].updateDetails({job_details:job}, false);
                } else {
                    this.jobs[job.id] = new JobModel(job);
                }
            });

        } catch (error) {
            console.error("Error in fetchJobs:", error);
            this.setError(error instanceof Error ? error.message : "Unknown error");
        } finally {
            this.setLoading(false);
        }
    }
}

const jobStore = new JobStore();
export default jobStore;