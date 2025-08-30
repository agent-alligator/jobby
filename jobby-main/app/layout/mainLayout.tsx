import React from 'react'
import { Outlet } from 'react-router'
import Header from '~/components/common/header'

function MainLayout() {
    return (
        <div>
            <Header />
            <Outlet />
        </div>
    )
}

export default MainLayout