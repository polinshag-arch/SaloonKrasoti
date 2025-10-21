// BelleVie.jsx
// Single-file React component for a responsive, minimalist beauty salon landing page.
// Requirements: TailwindCSS and Framer Motion must be installed and configured in your project.
// Usage: save as src/components/BelleVie.jsx and render <BelleVie /> in your app.

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const services = [
  { id: 1, title: 'Стрижки и укладки', desc: 'Индивидуальный подход, современные техники', price: 'от 1200 ₽', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60' },
  { id: 2, title: 'Маникюр и педикюр', desc: 'Классика, гель-лак, SPA-уход', price: 'от 800 ₽', img: 'https://images.unsplash.com/photo-1544033524-74d5c8f3c7d6?auto=format&fit=crop&w=800&q=60' },
  { id: 3, title: 'Косметология', desc: 'Чистка, уходовые процедуры, биоревитализация', price: 'от 1500 ₽', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60' },
  { id: 4, title: 'Массаж', desc: 'Расслабляющие и лечебные техники', price: 'от 1000 ₽', img: 'https://images.unsplash.com/photo-1584467735872-3a9baf9d18b8?auto=format&fit=crop&w=800&q=60' },
  { id: 5, title: 'Макияж', desc: 'Естественный и вечерний макияж', price: 'от 2000 ₽', img: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=60' }
];

const masters = [
  { id: 1, name: 'Алина Сергеевна', role: 'Старший парикмахер', exp: '8 лет опыта', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60' },
  { id: 2, name: 'Мария Иванова', role: 'Мастер маникюра', exp: '6 лет опыта', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=500&q=60' },
  { id: 3, name: 'Екатерина П.', role: 'Косметолог', exp: '5 лет опыта', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=60' }
];

const testimonials = [
  { id: 1, name: 'Ольга', text: 'Потрясающий салон! Атмосфера очень уютная, а мастер подобрал идеальную стрижку.', img: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { id: 2, name: 'Евгения', text: 'Маникюр держится уже 3 недели — супер качество и отличный сервис.', img: 'https://randomuser.me/api/portraits/women/58.jpg' },
  { id: 3, name: 'Марина', text: 'Спасибо за внимательное отношение и профессиональную косметологическую процедуру.', img: 'https://randomuser.me/api/portraits/women/44.jpg' }
];

export default function BelleVie() {
  const galleryRef = useRef(null);
  const [active, setActive] = useState(0);

  const scrollGallery = (dir = 'next') => {
    const el = galleryRef.current;
    if (!el) return;
    const w = el.clientWidth;
    if (dir === 'next') el.scrollBy({ left: w, behavior: 'smooth' });
    else el.scrollBy({ left: -w, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-serif text-pink-600">Belle<span className="font-semibold text-gold-600">Vie</span></div>
            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#home" className="hover:text-pink-500">Главная</a>
              <a href="#services" className="hover:text-pink-500">Услуги</a>
              <a href="#masters" className="hover:text-pink-500">Мастера</a>
              <a href="#gallery" className="hover:text-pink-500">Галерея</a>
              <a href="#testimonials" className="hover:text-pink-500">Отзывы</a>
              <a href="#contacts" className="hover:text-pink-500">Контакты</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:inline-block px-4 py-2 rounded-full border border-pink-200 text-sm bg-gradient-to-r from-white to-pink-50 shadow-sm">Войти</button>
            <a href="#contacts" className="inline-block px-4 py-2 rounded-full bg-pink-500 text-white text-sm shadow hover:scale-105 transition">Записаться онлайн</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="h-[70vh] md:h-[80vh] w-full overflow-hidden rounded-b-3xl">
          <img src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=60" alt="Salon interior" className="w-full h-full object-cover brightness-90" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white px-6">
              <h1 className="text-3xl md:text-5xl font-serif leading-tight drop-shadow-lg">Красота начинается здесь</h1>
              <p className="mt-4 text-sm md:text-lg max-w-xl mx-auto drop-shadow">Профессиональный уход за волосами, лицом и телом — в атмосфере уюта и заботы.</p>
              <div className="mt-6 flex justify-center gap-4">
                <a href="#contacts" className="px-6 py-3 rounded-full bg-pink-500 text-white font-medium shadow hover:scale-105 transition">Записаться сейчас</a>
                <a href="#services" className="px-6 py-3 rounded-full border border-white/50 text-white bg-white/10 text-sm">Наши услуги</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Services */}
        <section id="services" className="py-8">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-semibold mb-6">Наши услуги</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <motion.article key={s.id} whileHover={{ y: -6 }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="h-44 w-full overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-medium">{s.title}</h3>
                  <p className="text-sm text-gray-500 mt-2">{s.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm font-semibold text-pink-600">{s.price}</div>
                    <a href="#contacts" className="text-sm px-3 py-1 rounded-full border border-pink-100 text-pink-600">Подробнее</a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Masters */}
        <section id="masters" className="py-12">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-semibold mb-6">Наши мастера</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {masters.map(m => (
              <motion.div key={m.id} whileHover={{ scale: 1.02 }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative bg-white rounded-2xl overflow-hidden shadow-sm">
                <img src={m.img} alt={m.name} className="w-full h-56 object-cover" />
                <div className="p-4">
                  <h3 className="font-medium">{m.name}</h3>
                  <p className="text-sm text-gray-500">{m.role} • {m.exp}</p>
                </div>
                <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
                  <div className="mb-6 opacity-0 hover:opacity-100 pointer-events-auto transition-opacity">
                    <a href="#contacts" className="px-4 py-2 rounded-full bg-pink-500 text-white">Записаться</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-12">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-semibold mb-6">Галерея</motion.h2>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <div ref={galleryRef} className="snap-x snap-mandatory flex gap-4 overflow-x-auto scroll-smooth p-4">
                {[
                  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=60',
                  'https://images.unsplash.com/photo-1533777324565-a040eb52fac2?auto=format&fit=crop&w=1200&q=60',
                  'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=60',
                  'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=1200&q=60'
                ].map((src, i) => (
                  <div key={i} className="snap-center min-w-[70%] sm:min-w-[45%] md:min-w-[30%] bg-white rounded-2xl overflow-hidden shadow">
                    <img src={src} alt={`gallery-${i}`} className="w-full h-64 object-cover" />
                    <div className="p-4">
                      <p className="text-sm text-gray-600">До / После / Интерьер / Атмосфера</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-4 flex gap-2">
              <button onClick={() => scrollGallery('prev')} aria-label="prev" className="p-2 bg-white rounded-full shadow">◀</button>
              <button onClick={() => scrollGallery('next')} aria-label="next" className="p-2 bg-white rounded-full shadow">▶</button>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-12">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-semibold mb-6">Отзывы клиентов</motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <motion.blockquote key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-gray-500">Клиент</div>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">“{t.text}”</p>
              </motion.blockquote>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contacts" className="py-12">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl font-semibold mb-6">Контакты</motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.form initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input aria-label="Имя" placeholder="Имя" className="p-3 border rounded-lg" />
                <input aria-label="Телефон" placeholder="Телефон" className="p-3 border rounded-lg" />
                <select aria-label="Услуга" className="p-3 border rounded-lg col-span-1 sm:col-span-2">
                  <option>Выберите услугу</option>
                  <option>Парикмахерские услуги</option>
                  <option>Маникюр и педикюр</option>
                  <option>Косметология</option>
                  <option>Массаж</option>
                  <option>Макияж</option>
                </select>
                <textarea aria-label="Сообщение" placeholder="Сообщение" className="p-3 border rounded-lg col-span-1 sm:col-span-2" rows={4}></textarea>
              </div>
              <div className="mt-4 flex gap-4">
                <button type="button" className="px-4 py-2 bg-pink-500 text-white rounded-full">Отправить</button>
                <button type="reset" className="px-4 py-2 border rounded-full">Очистить</button>
              </div>
            </motion.form>

            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-medium">Адрес и время работы</h3>
              <p className="text-sm text-gray-600 mt-2">г. Москва, ул. Примерная, д. 10</p>
              <p className="text-sm text-gray-600">Пн–Пт: 10:00 — 20:00 • Сб–Вс: 10:00 — 18:00</p>

              <div className="mt-4">
                <h4 className="text-sm font-medium">Социальные сети</h4>
                <div className="flex gap-3 mt-2">
                  <a href="#" className="text-sm underline">Instagram</a>
                  <a href="#" className="text-sm underline">Telegram</a>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-medium">На карте</h4>
                {/* Simple embed. Replace src with your Google Maps embed or other map provider */}
                <div className="mt-2 rounded-lg overflow-hidden border">
                  <iframe title="BelleVie map" className="w-full h-48" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.0000000000005!2d37.6173!3d55.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4110000000000000%3A0x0000000000000000!2sМосква!5e0!3m2!1sru!2sru!4v0000000000000" loading="lazy"></iframe>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="text-lg font-serif text-pink-600">Belle<span className="font-semibold text-gold-600">Vie</span></div>
            <div className="text-sm text-gray-500">© {new Date().getFullYear()} BelleVie. Все права защищены.</div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden sm:flex gap-4 text-sm text-gray-600">
              <a href="#services">Услуги</a>
              <a href="#masters">Мастера</a>
              <a href="#contacts">Контакты</a>
            </nav>
            <div className="flex gap-3">
              <a href="#" className="text-sm underline">Instagram</a>
              <a href="#" className="text-sm underline">Telegram</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Small style overrides for gold tone (Tailwind config recommended) */}
      <style jsx>{`\n        :root { --gold: #c79a3a; }\n      `}</style>
    </div>
  );
}
