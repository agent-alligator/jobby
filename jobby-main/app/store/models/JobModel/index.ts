import { makeAutoObservable } from "mobx";
import { apiEndpoints } from "~/config";
import jobStore from "~/store/jobStore";
import jwtStore from "~/store/jwtStore";

export class JobModel {
    id: string;
    title: string;
    rating?: number;
    companyLogoUrl?: string;
    location?: string;
    jobDescription?: string;
    employmentType?: string;
    packagePerAnnum?: string;
    companyWebsiteUrl?: string;
    skills?: Array<{ imageUrl: string; name: string }>;
    lifeAtCompany?: { description: string; imageUrl: string };
    similarJobs?: Array<Partial<JobModel>>;

    isLoading: boolean = true;
    error: null | string = null;


    constructor(data: any, isDetailed = false) {
        // Common fields (list & details)
        makeAutoObservable(this);
        this.id = data.id;
        this.title = data.title;
        this.rating = data.rating;
        this.companyLogoUrl = data.company_logo_url;
        this.location = data.location;
        this.jobDescription = data.job_description;
        this.employmentType = data.employment_type;
        this.packagePerAnnum = data.package_per_annum;

        // Details fields
        if (data.company_website_url) this.companyWebsiteUrl = data.company_website_url;
        if (data.skills) {
            this.skills = data.skills.map((s: any) => ({
                imageUrl: s.image_url,
                name: s.name,
            }));
        }
        if (data.life_at_company) {
            this.lifeAtCompany = {
                description: data.life_at_company.description,
                imageUrl: data.life_at_company.image_url,
            };
        }
    }

    updateDetails(data: any, withDetails = true) {
        // Update with details data
        this.title = data.job_details.title;
        this.rating = data.job_details.rating;
        this.companyLogoUrl = data.job_details.company_logo_url;
        this.location = data.job_details.location;
        this.jobDescription = data.job_details.job_description;
        this.employmentType = data.job_details.employment_type;
        this.packagePerAnnum = data.job_details.package_per_annum;
        this.companyWebsiteUrl = data.job_details.company_website_url;
        if (data.job_details.skills) {
            this.skills = data.job_details.skills.map((s: any) => ({
                imageUrl: s.image_url,
                name: s.name,
            }));
        }
        if (data.job_details.life_at_company) {
            this.lifeAtCompany = {
                description: data.job_details.life_at_company.description,
                imageUrl: data.job_details.life_at_company.image_url,
            };
        }
        if (data.similar_jobs) {
            this.similarJobs = data.similar_jobs?.map((j: any) => ({
                id: j.id,
                title: j.title ,
                rating: j.rating,
                location: j.location,
                companyLogoUrl: j.company_logo_url,
                employmentType: j.employment_type,
                packagePerAnnum: j.package_per_annum,
                jobDescription: j.job_description
            })) ?? [];
        }
    }

    setLoading(loading: boolean) {
        this.isLoading = loading;
    }

    setError(error: string | null) {
        this.error = error;
    }

    async getJobDetail() {
        this.setLoading(true);
        this.setError(null);

        const jwt = jwtStore.jwtToken;

        try {
            const res = await fetch(`${apiEndpoints.jobs}/${this.id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwt}`
                }
            });

            if (!res.ok) {
                throw new Error("Failed to fetch job details");
            }

            const apiRes = await res.json();
            this.updateDetails(apiRes);

        } catch (error) {
            this.setError(error instanceof Error ? error.message : "Unknown error");
        } finally {
            this.setLoading(false);
        }
    }
}