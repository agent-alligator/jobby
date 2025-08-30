import { observer } from 'mobx-react'
import React, { useEffect } from 'react'
import Button from '~/components/common/button';
import Loader from '~/components/common/loader';
import jwtStore from '~/store/jwtStore';
import profileStore from '~/store/profileStore'

const Profile = observer(() => {
    const profile = profileStore;
    const jwtToken = jwtStore.jwtToken;

    const fetchProfile = async () => {
        if (!jwtToken) { return }
        await profile.fetchProfile(jwtToken);
    }

    const handleRetry = () => {
        fetchProfile();
    };

    useEffect(() => {
        fetchProfile()
    }, [jwtToken])

    if (profile.isLoading) {
        return (
            <div className="w-full p-6 rounded-lg flex flex-col aspect-[16/9] justify-center items-center">
                <Loader />
            </div>
        );
    }

    if (profile.error) {
        return (
            <div className="w-full p-6 rounded-lg flex flex-col aspect-[16/9] justify-center items-center">
                <Button onClick={handleRetry}>Retry</Button>
            </div>
        );
    }

    return (
        <div className="w-full p-6 bg-[url('/profile-bg.png')] bg-cover bg-center rounded-lg flex flex-col aspect-[16/9] justify-center">
            <div>
                <img
                    src={profile.data?.avatarUrl}
                    className="size-12 shrink-0 rounded-full bg-gray-950/5 outline -outline-offset-1 outline-gray-950/10 dark:outline-white/10"
                    alt="profile"
                />
            </div>
            <div className="text-primary mt-2 text-lg font-semibold">{profile.data?.name}</div>
            <div className="text-black mt-4 text-base">{profile.data?.shortBio}</div>
        </div>
    )
})

export default Profile