import React from 'react';

type WindowLayoutProps = {
	children: React.ReactNode;
	className?: string;
};

export function WindowLayout({ children, className }: WindowLayoutProps) {
	return (
		<div className={`min-h-screen font-sans antialiased bg-gray-50 text-gray-900 dark:bg-neutral-950 dark:text-neutral-100 ${className ?? ''}`}>
			<div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
		</div>
	);
}


