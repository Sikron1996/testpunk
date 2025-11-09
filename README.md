# x402punks-endpoint

Оплатний endpoint по стандарту **x402** для мережі **BSC** з оплатою **1 USDC**.

## Що робить
- На запит `GET /api/pay` повертає `402 Payment Required` з x402-полем
- Платіж виконується через фасилітатор: `https://facilitator.x402bscan.io`
- Приймається 1 USDC на адресу: `0xF97a410f2f0b64Cb5820baD63d878c3A967235AA`
- Після підтвердження (callback з `?paid=true`) повертає:
  ```json
  {
    "status": "success",
    "message": "✅ Payment successful"
  }
  ```

## Файли
- `api/pay.js` — головний endpoint
- `vercel.json` — конфіг для Vercel
- `package.json` — базова конфігурація проєкту

## Як задеплоїти на Vercel
1. Зайди на https://vercel.com і створи акаунт (якщо нема)
2. Створи новий проєкт і залий цей репозиторій/папку
3. Vercel сам побачить `api/pay.js` і створить serverless-функцію
4. Після деплою endpoint буде за адресою:
   ```
   https://your-project-name.vercel.app/api/pay
   ```
5. Саме цю адресу вкажи в полі `resource` у своїх інших сервісах, якщо треба.

## Зміна параметрів
Відкрий `api/pay.js` і поміняй:
- `network` — якщо інша мережа
- `asset` — якщо інший токен
- `payTo` — якщо інша адреса отримувача
- `maxAmountRequired` — якщо інша сума

## Примітка
Повернення 402 — це норма для x402. Клієнти типу **x402bscan** або **PayAI** вміють це читати і показують UI для оплати.
