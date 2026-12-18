# خطة شهادة Playwright 101

> **القاعدة الأساسية:** ما بننتقل لنقطة جديدة قبل ما تفهم اللي قبلها.
> النقطة بتخلص ✅ بس لما: (1) تشرحها بكلامك، (2) تكتب الاختبار بإيدك وينجح، (3) تجاوب على سؤال أو سؤالين عنها.

## الامتحان
| المرحلة | التفاصيل |
|---|---|
| اختبار نظري | 40 سؤال MCQ خلال 45 دقيقة |
| مشروع عملي | 36 ساعة، تكتب اختبار Playwright لسيناريو معين وتسلّمه عبر GitHub |
| النجاح | 70% |
| الإعادة | بعد 45 يوم |
| الصلاحية | سنتين، والشهادة ببلاش |

⚠️ تفاصيل السيناريو مش منشورة. بالنسبة القديمة (LambdaTest) كانت على Selenium Playground، وبتنشغل على السحابة تبعهم على أكثر من متصفح بنفس الوقت. بنتأكد لما تسجّل.

---

## المرحلة 0: التجهيز
- [x] عمل المجلد وترتيبه
- [x] تنزيل Playwright وTypeScript (بدون متصفحات، بنستخدم Chrome اللي عندك)
- [x] تشغيل أول اختبار تجريبي
- [x] ربط المشروع بـ GitHub

## الجزء أ: مراجعة خطة Gemini مع تطبيق عملي
| # | النقطة | الحالة |
|---|---|---|
| 01 | هيكلة ملف الاختبار: `import { test }`، `async ({ page })`، `page.goto()`، ➕ `test.describe` و`beforeEach` | ⬜ |
| 02 | آلية التحديد ولماذا المحددات الدلالية أولاً، ➕ **auto-waiting** | ⬜ |
| 03 | الـ Locators: `getByRole`، `getByLabel`، `getByPlaceholder`، `getByText`، `page.locator`، ➕ `getByTestId` و`.filter()` و`.nth()` | ⬜ |
| 04 | الـ Actions: مراجعة `fill` و`click` و`clear` و`press`، **جديد:** `check` و`uncheck` و`selectOption` | ⬜ |
| 05 | الـ Assertions بـ `expect`: ‏`toBeVisible`، `toHaveText`، `toHaveValue`، `toBeChecked`… | ⬜ |
| — | أدوات: UI Mode، `codegen`، Trace Viewer، وملف `playwright.config.ts` | ⬜ |
| — | **اختبار مراجعة للجزء أ** (MCQ) | ⬜ |

**TypeScript بالجزء أ:** `const`/`let`، الأنواع الأساسية، `async`/`await`، الـ functions، الـ import/export، الـ arrays والـ objects.

## الجزء ب: مواضيع جديدة (فيديوهات 5 → 11)
| # | النقطة | فيديو | الحالة |
|---|---|---|---|
| 06 | Alerts و Dropdowns | 5 | ⬜ |
| 07 | Frames والنوافذ (tabs/popups) | 6 | ⬜ |
| 08 | Date Pickers | 7 | ⬜ |
| 09 | رفع وتنزيل الملفات | 8 | ⬜ |
| 10 | Page Object Model | 9 | ⬜ |
| 11 | Fixtures | 10 | ⬜ |
| 12 | عدة متصفحات + السحابة TestMu AI + الصور والفيديو والـ logs | 11 | ⬜ |
| — | من المنهج: browser contexts و network mocking | — | ⬜ |

**TypeScript بالجزء ب:** template strings، الـ classes (للـ POM)، `process.env` (للسحابة).

## الجزء ج: بروفة الامتحان
- [ ] بروفة نظرية: 40 سؤال خلال 45 دقيقة (`quizzes/mock-exam-40q.md`)
- [ ] بروفة عملية: سيناريوهات Selenium Playground على السحابة، بشروط الامتحان (`tests/C-mock-exam/`)
- [ ] رفع البروفة على GitHub بالشكل المطلوب

## المرحلة الأخيرة: الامتحان الحقيقي
- [ ] التسجيل: https://www.testmuai.com/certifications/playwright-101/
- [ ] قراءة تفاصيل المشروع الحقيقية وتعديل الخطة إذا لزم
- [ ] الاختبار النظري
- [ ] المشروع العملي والتسليم
