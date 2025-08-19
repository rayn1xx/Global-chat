# vite-template-redux

Uses [Vite](https://vitejs.dev/), [Vitest](https://vitest.dev/), and [React Testing Library](https://github.com/testing-library/react-testing-library) to create a modern [React](https://react.dev/) app compatible with [Create React App](https://create-react-app.dev/)

```sh
npx degit reduxjs/redux-templates/packages/vite-template-redux my-app
```

## Goals

- Easy migration from Create React App or Vite
- As beginner friendly as Create React App
- Optimized performance compared to Create React App
- Customizable without ejecting

## Scripts

- `dev`/`start` - start dev server and open browser
- `build` - build for production
- `preview` - locally preview production build
- `test` - launch test runner

## Inspiration

- [Create React App](https://github.com/facebook/create-react-app/tree/main/packages/cra-template)
- [Vite](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react)
- [Vitest](https://github.com/vitest-dev/vitest/tree/main/examples/react-testing-lib)

Этот проект собран на базе шаблона vite-template-redux и использует современные инструменты разработки: Vite, React, Redux Toolkit, TypeScript, а также Vitest и React Testing Library для тестирования.

Структура проекта следующая: в корне находятся index.html, package.json и vite.config.ts. В папке src лежат основные файлы приложения: папка app со store, middleware и глобальной настройкой redux, папка components с UI-компонентами (в частности, компоненты чата находятся в components/chat), папка features с redux-slices (например, authSlice, chatSlice), папка pages со страницами приложения (LoginPage, ChatPage и другие), папка types с общими типами (например, chat.ts с типом Message). Также в src находятся App.tsx – корневой компонент приложения и main.tsx – точка входа, монтирующая React и подключающая store.

Основной стек проекта: Vite как сборщик и dev-сервер, React 18 для UI, Redux Toolkit для управления состоянием, TypeScript для строгой типизации, React Router для маршрутизации, Vitest и React Testing Library для юнит и компонентных тестов.

Доступные скрипты: npm run dev запускает dev-сервер на http://localhost:5173
, npm run build собирает проект для production, npm run preview позволяет локально проверить production-сборку, npm run test запускает тесты.

Чтобы запустить фронтенд, нужно перейти в папку homework-frontend, установить зависимости командой npm install и запустить dev-сервер через npm run dev. Vite выведет адрес, обычно http://localhost:5173
. Важно, что фронтенд ожидает работающий backend на http://localhost:3001
, поэтому перед запуском убедись, что сервер поднят.

Вывод даты сообщений реализован в компоненте MessageItem.tsx: значение msg.createdAt парсится в объект Date и форматируется методом toLocaleString(). Благодаря этому новые сообщения, которые приходят с корректным createdAt из backend, отображаются с нормальной датой и временем вместо “Invalid Date”.

Для полноценного теста работы системы запусти backend командой npm start в папке homework-backend, затем запусти фронтенд командой npm run dev в папке homework-frontend и открой выданный адрес. После логина отправь новое сообщение в чат и убедись, что в карточке сообщения отображается корректная локальная дата и время.