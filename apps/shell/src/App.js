import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense, lazy, useState } from 'react';
const DashboardPage = lazy(() => import('remoteDashboard/DashboardPage'));
const UsersPage = lazy(() => import('remoteUsers/UsersPage'));
function App() {
    const [view, setView] = useState('dashboard');
    return (_jsxs("div", { style: { fontFamily: 'system-ui, sans-serif' }, children: [_jsxs("header", { style: {
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem',
                    background: '#f4f3ec',
                    borderBottom: '1px solid #e5e4e7'
                }, children: [_jsx("h1", { style: { margin: 0, fontSize: '1.5rem' }, children: "Backoffice Shell" }), _jsxs("nav", { style: { display: 'flex', gap: '1rem' }, children: [_jsx("button", { onClick: () => setView('dashboard'), style: { fontWeight: view === 'dashboard' ? 'bold' : 'normal' }, children: "Dashboard" }), _jsx("button", { onClick: () => setView('users'), style: { fontWeight: view === 'users' ? 'bold' : 'normal' }, children: "Usuarios" })] })] }), _jsx("main", { children: _jsx(Suspense, { fallback: _jsx("div", { style: { padding: '2rem' }, children: "Cargando..." }), children: view === 'dashboard' ? _jsx(DashboardPage, {}) : _jsx(UsersPage, {}) }) })] }));
}
export default App;
