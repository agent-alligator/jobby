import React, { useEffect } from 'react';
import { useLocation, Outlet, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth';
import { observer } from 'mobx-react';
import jwtStore from '~/store/jwtStore';

const LOGIN_ROUTE = "/login";
const HOME_ROUTE = "/";

const AuthLayout = observer(function ({ children }: { children: React.ReactNode }) {
    const isAuthenticated = jwtStore.isAuthenticated;
    const { pathname } = useLocation();
    const navigate = useNavigate();

    console.log("Auth layout",isAuthenticated, pathname );

    useEffect(() => {
        jwtStore.initStore();
        if (isAuthenticated === null) return; // wait for auth status

        if (isAuthenticated && pathname === LOGIN_ROUTE) {
            navigate(HOME_ROUTE, { replace: true });
        }

        if (!isAuthenticated && pathname !== LOGIN_ROUTE) {
            navigate(LOGIN_ROUTE, { replace: true });
        }
    }, [isAuthenticated, pathname, navigate]);

    if (isAuthenticated === null) {
        return null;
    }

    return <Outlet />;
})

export default AuthLayout;
