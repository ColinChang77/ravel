import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Ravel｜把收藏，變成你的知識', description: '收集、整理、連結、學習與記憶。Ravel 個人知識管理互動原型。' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="zh-Hant"><body>{children}</body></html>; }
