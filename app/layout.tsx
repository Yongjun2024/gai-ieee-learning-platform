// Navigation Layout for the Application

import React from 'react';
import Link from 'next/link';

const Layout: React.FC = ({ children }) => {
    return (
        <div>
            <header>
                <nav>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/courses">Courses</Link></li>
                        <li><Link href="/demonstrations">Demonstrations</Link></li>
                        <li><Link href="/dashboard">Dashboard</Link></li>
                    </ul>
                </nav>
            </header>
            <main>{children}</main>
        </div>
    );
};

export default Layout;