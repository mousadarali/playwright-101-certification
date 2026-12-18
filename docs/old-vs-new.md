# الطرق القديمة (بالفيديوهات) مقابل الحديثة

الفيديوهات بتستخدم نسخة قديمة من Playwright. **اعرف القديم** (ممكن يجي بأسئلة MCQ)، بس **اكتب بالحديث**.

| بالفيديو (قديم) ❌ | اليوم (الصح) ✅ | ليش |
|---|---|---|
| `page.click('#btn')` | `page.getByRole('button', { name: 'Submit' }).click()` | الـ locators أوضح وأثبت |
| `page.fill('#name', 'Ali')` | `page.getByLabel('Name').fill('Ali')` | نفس السبب |
| `page.$('...')` / `page.$$('...')` | `page.locator('...')` | الـ locator بيستنى العنصر لحاله |
| `page.waitForSelector(...)` | ما بتحتاجه | Playwright عنده auto-waiting |
| `page.waitForTimeout(3000)` | `await expect(el).toBeVisible()` | الانتظار الثابت بطيء وبيخرب الاختبارات |
| `expect(await el.textContent()).toBe('Hi')` | `await expect(el).toHaveText('Hi')` | الـ web-first assertions بتعيد المحاولة لحالها |
| `const { test } = require('@playwright/test')` | `import { test, expect } from '@playwright/test'` | طريقة TypeScript/ES Modules الحديثة |

> رح نضيف على هالجدول كل ما نلاقي شي قديم بفيديو.
