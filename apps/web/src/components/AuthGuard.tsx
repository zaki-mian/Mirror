import { Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';

/** Routes that don't require authentication */
const PUBLIC_ROUTES = new Set([
    '/',
    '/login',
    '/logout',
    '/onboarding',
    '/welcome',
    '/privacy',
    '/help',
]);

/** Routes that require admin role */
const ADMIN_ROUTES = new Set([
    '/admin',
]);

interface AuthGuardProps {
    children: React.ReactNode;
}

/**
 * AuthGuard — wraps routes that require authentication.
 * If the user isn't authenticated and the route isn't public,
 * redirects to /login with a `from` state for post-login redirect.
 * Admin routes redirect non-admin users to /dashboard.
 */
export function AuthGuard({ children }: AuthGuardProps) {
    const { isAuthenticated, isAdmin } = useUser();
    const location = useLocation();

    // Always allow public routes
    if (PUBLIC_ROUTES.has(location.pathname)) {
        return <>{children}</>;
    }

    // Redirect unauthed users to login
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    // Redirect non-admins from admin routes
    if (ADMIN_ROUTES.has(location.pathname) && !isAdmin) {
        return <Navigate to="/dashboard" replace />;
    }

    return <>{children}</>;
}

export default AuthGuard;
