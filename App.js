
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const user = {
    name: 'Phan Bảo Trung',
    title: 'Lập trình Web · Lập trình Nhúng · Lập trình AI',
    shortIntro: 'Xin chào, tôi là Phan Bảo Trung. Lập trình viên nhiều kỹ năng — thích xây dựng giải pháp thực tế và học công nghệ mới mỗi ngày.',
    email: 'trungtrung8810@gmail.com',
    phone: '0971294705',
    facebook: 'https://www.facebook.com/share/1BH4m37xex/',
    github: 'https://github.com/',
    tiktok: 'https://www.tiktok.com/@latte.tm8810?_t=ZS-90ZhxL4uZgu&_r=1'
  };

  const skills = [
    'HTML, CSS, JavaScript, TypeScript',
    'React, Next.js, Vue (frontend)',
    'Node.js, Express, Django, Flask (backend)',
    'C / C++ / Embedded (nhúng)',
    'Python, Machine Learning, PyTorch, TensorFlow',
    'Databases: MySQL, PostgreSQL, MongoDB',
    'Cloud, DevOps: Docker, AWS/GCP, CI/CD',
    'Bảo mật, lưu trữ và quản lý dữ liệu'
  ];

  const projects = [
    {
      name: 'Game Panel Suite',
      desc: 'Các panel điều khiển tùy chỉnh cho nhiều tựa game — tập trung vào hiệu suất và bảo mật.',
      details: 'Viết logic server, giao diện quản trị và tích hợp hệ thống lưu trữ.'
    },
    {
      name: 'Hệ thống IoT nhúng',
      desc: 'Dự án nhúng tích hợp cảm biến, giao tiếp mạng và dashboard giám sát.',
      details: 'Thiết kế firmware, giao thức truyền dữ liệu nhẹ, và backend thu thập.'
    },
    {
      name: 'Mẫu AI mini',
      desc: 'Proof-of-concept cho bài toán xử lý dữ liệu và inference nhẹ trên edge.',
      details: 'Tối ưu mô hình, triển khai inference và pipeline dữ liệu.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 flex items-center justify-center text-white font-bold">PT</div>
          <div>
            <div className="font-semibold">{user.name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">{user.title}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="px-3 py-1 rounded-md border dark:border-gray-700 text-sm"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? 'Sáng' : 'Tối'}
          </button>

          <a href={user.github} target="_blank" rel="noreferrer" className="text-sm underline">GitHub</a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-20">
        <section className="grid md:grid-cols-3 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="md:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow p-8"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0D6EFD&color=fff&rounded=true&size=128`} alt="avatar" className="w-28 h-28 rounded-full" />

              <div>
                <h1 className="text-2xl font-bold">Xin chào, tôi là <span className="text-indigo-500">{user.name}</span>.</h1>
                <p className="mt-2 text-gray-700 dark:text-gray-300">{user.shortIntro}</p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={`mailto:${user.email}`} className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">Gửi email</a>
                  <a href={user.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border text-sm">GitHub</a>
                  <a href={user.facebook} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border text-sm">Facebook</a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-lg">Tôi làm gì</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">Chuyên phát triển web, hệ thống nhúng và ứng dụng AI — tập trung vào hiệu suất, bảo mật và giải pháp thực tế. Tôi cũng chuyên viết code panel cho các tựa game và xây dựng các hệ thống backend ổn định.</p>
            </div>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold">Kỹ năng chính</h4>
                <ul className="mt-3 space-y-2">
                  {skills.map((s, i) => (
                    <li key={i} className="text-sm">• {s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold">Công nghệ & công cụ</h4>
                <p className="mt-3 text-sm">Sử dụng thành thạo: Docker, Git, CI/CD, AWS/GCP, MySQL/Postgres, MongoDB. Có kinh nghiệm tối ưu hoá, bảo mật và triển khai trên môi trường production.</p>
              </div>
            </div>

          </motion.div>

          <motion.aside
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6"
          >
            <h4 className="font-semibold">Liên hệ</h4>
            <div className="mt-3 text-sm">
              <div>Email: <a href={`mailto:${user.email}`} className="underline">{user.email}</a></div>
              <div>SĐT: <a href={`tel:${user.phone}`} className="underline">{user.phone}</a></div>
              <div className="mt-3 flex gap-3">
                <a href={user.github} target="_blank" rel="noreferrer" className="text-sm underline">GitHub</a>
                <a href={user.facebook} target="_blank" rel="noreferrer" className="text-sm underline">Facebook</a>
                <a href={user.tiktok} target="_blank" rel="noreferrer" className="text-sm underline">TikTok</a>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-medium">Nhanh</h5>
              <p className="text-sm mt-2">Nếu bạn muốn gửi thông tin nhanh: <a href={`mailto:${user.email}?subject=Liên hệ từ website`} className="underline">Gửi email</a></p>
            </div>
          </motion.aside>
        </section>

        <section className="mt-10">
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
            <h3 className="font-semibold text-lg">Dự án nổi bật</h3>
            <div className="mt-4 grid md:grid-cols-3 gap-4">
              {projects.map((p, idx) => (
                <article key={idx} className="p-4 border rounded-lg dark:border-gray-700">
                  <h4 className="font-semibold">{p.name}</h4>
                  <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">{p.desc}</p>
                  <p className="text-xs mt-3 text-gray-500 dark:text-gray-400">{p.details}</p>
                </article>
              ))}
            </div>

            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">Ghi chú: Chuyên viết code panel cho các tựa game. Được gọi là lập trình viên tốt nhất THPT Hoằng Hóa (tự nhận 😄).</p>
          </motion.div>
        </section>

        <section className="mt-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
            <h3 className="font-semibold text-lg">Kinh nghiệm & Giá trị</h3>
            <ul className="mt-3 list-disc pl-5 text-sm space-y-2 text-gray-700 dark:text-gray-300">
              <li>Phát triển and duy trì backend bền vững cho ứng dụng quy mô nhỏ và vừa.</li>
              <li>Thiết kế firmware nhúng cho phần cứng IoT và tích hợp hệ thống.</li>
              <li>Tối ưu hoá pipeline dữ liệu & mô hình AI để chạy hiệu quả trên edge/cloud.</li>
            </ul>
          </motion.div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400">
          <div className="max-w-2xl mx-auto">© {new Date().getFullYear()} {user.name}. Thiết kế giao diện hiện đại, responsive — Dark/Light mode hỗ trợ.</div>
        </footer>
      </main>
    </div>
  );
}
