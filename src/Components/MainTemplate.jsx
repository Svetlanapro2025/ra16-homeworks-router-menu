import { Outlet } from 'react-router';
import { Menu } from './Menu';

export function MainTemplate() {
    return (
        <div>
            <header>
                <Menu />            
            </header>
            <main className="page">
                <Outlet />
            </main>
        </div>
    );
};