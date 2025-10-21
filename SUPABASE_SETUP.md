# Инструкция по настройке таблицы bookings в Supabase

## 📋 Создание таблицы bookings

1. Откройте ваш проект в Supabase: https://app.supabase.com
2. Перейдите в раздел **Table Editor** (слева в меню)
3. Нажмите **New Table**
4. Назовите таблицу: `bookings`

## 🗂️ Структура таблицы

Создайте следующие колонки:

| Название колонки | Тип данных | Настройки |
|-----------------|-----------|----------|
| `id` | uuid | Primary Key, Default: `gen_random_uuid()` |
| `service_id` | uuid | Nullable: false |
| `service_name` | text | Nullable: false |
| `client_name` | text | Nullable: false |
| `client_email` | text | Nullable: false |
| `client_phone` | text | Nullable: true |
| `preferred_date` | timestamptz | Nullable: false |
| `created_at` | timestamptz | Default: `now()` |

## 🔧 SQL-запрос для создания таблицы

Можете также использовать SQL Editor и выполнить этот запрос:

```sql
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID NOT NULL,
    service_name TEXT NOT NULL,
    client_name TEXT NOT NULL,
    client_email TEXT NOT NULL,
    client_phone TEXT,
    preferred_date TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Создаем индекс для быстрого поиска по email и service_id
CREATE INDEX idx_bookings_email_service ON public.bookings(client_email, service_id);

-- Создаем индекс для поиска по дате
CREATE INDEX idx_bookings_date ON public.bookings(preferred_date);
```

## 🔐 Настройка политик безопасности (RLS)

Если у вас включен Row Level Security (RLS), создайте политику для публичного доступа:

```sql
-- Разрешаем вставку записей (INSERT)
CREATE POLICY "Allow public insert bookings"
ON public.bookings
FOR INSERT
TO public
WITH CHECK (true);

-- Разрешаем чтение записей (SELECT) - опционально
CREATE POLICY "Allow public read bookings"
ON public.bookings
FOR SELECT
TO public
USING (true);
```

## ✅ Проверка работы

После создания таблицы:

1. Откройте ваш сайт: `file:///C:/Users/Polina/Desktop/Салон%20%20красоты/index.html`
2. Нажмите на кнопку **"Записаться"** на любой услуге
3. Заполните форму и нажмите **"Подтвердить запись"**
4. Проверьте таблицу `bookings` в Supabase - должна появиться новая запись

## 🐛 Отладка

Откройте консоль браузера (F12) для просмотра логов:
- ✅ Успешное сохранение: "Запись успешно сохранена"
- ❌ Ошибки будут показаны в консоли

## 📊 Просмотр записей

В Supabase Table Editor вы увидите все записи с информацией:
- Имя клиента
- Email
- Телефон
- Выбранная услуга
- Желаемая дата и время

---

**Готово!** Система записи полностью настроена и работает 🎉
