import './globals.css';

export const metadata = {
  title: 'Todo List — Next.js',
  description: '一个基于 Next.js 的待办事项应用',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="app-container">
          <header className="app-header">
            <h1>📋 Todo List</h1>
            <p>跟着 Next.js 官方教程学做的待办事项应用</p>
          </header>

          <main className="app-main">
            {children}
          </main>

          <footer className="app-footer">
            <p>Built with Next.js · {new Date().getFullYear()}</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
