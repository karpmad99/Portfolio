import React from 'react';

type WindowLayoutProps = {
	children: React.ReactNode;
	className?: string;
};

export function WindowLayout({ children, className }: WindowLayoutProps) {
	return (
		<div className={`min-h-screen stage font-sans antialiased bg-bg text-ink ${className ?? ''}`}>
			<div className="mx-auto max-w-7xl px-4 py-5">{children}</div>
		</div>
	);
}


