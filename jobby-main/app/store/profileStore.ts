import { makeAutoObservable } from "mobx";
import { apiEndpoints } from "~/config";
import { ProfileModel } from "./models/ProfileModel";
import type { ProfileApiResponse } from "./types/ProfileTypes";

export class ProfileStore {
    isLoading: boolean = true;
    error: null | string = null;
    data: ProfileModel | null = null;

    constructor(){
        makeAutoObservable(this);
    }

    async fetchProfile(jwtToken: string){
        this.isLoading = true;
        this.error = null;

        try {
            const res = await fetch(apiEndpoints.profile, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${jwtToken}`
                }
            });

            if (!res.ok) {
                throw new Error("Failed to fetch profile");
            }
            const apiRes:ProfileApiResponse = await res.json();

            this.data = new ProfileModel(apiRes);

        } catch (error) {
            this.error = error instanceof Error ? error.message : "Unknown error";
        }finally{
            this.isLoading = false;
        }
    }
}


export const profileStore = new ProfileStore();
export default profileStore;