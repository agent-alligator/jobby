import type { ProfileApiResponse } from "~/store/types/ProfileTypes";

export class ProfileModel {
    name: string;
    avatarUrl: string;
    shortBio: string;

    constructor(data: ProfileApiResponse) {
        const { profile_details } = data;
        this.name = profile_details.name;
        this.avatarUrl = profile_details.profile_image_url;
        this.shortBio = profile_details.short_bio;
    }
}