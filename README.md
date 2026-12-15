# Translator

Приложение с формой входа и личной страницей. После успешного входа открывается страница «Добро пожаловать в Translator!». Кнопка «Выход» в правом верхнем углу завершает сессию и возвращает форму входа.

Сервер написан на Java и Spring Boot, интерфейс — на React, TypeScript и JavaScript. Учётные записи хранятся в PostgreSQL, пароли хешируются с BCrypt.

## Запуск в Windows

Понадобятся JDK 21 или новее, Maven, Node.js 22.12 или новее и запущенный Docker Desktop с Docker Compose.

Из корня проекта выполните в PowerShell:

```powershell
docker compose up -d --wait
  npm.cmd --prefix frontend ci
npm.cmd --prefix frontend run build
$env:TRANSLATOR_INITIAL_PASSWORD = 'TranslatorDemo2026!'
mvn.cmd spring-boot:run
```

Откройте [Translator](http://127.0.0.1:8080). При первом запуске с указанными настройками логин — `translator`, пароль — `TranslatorDemo2026!`. Можно выбрать свой пароль до первого запуска и указать свой логин через `TRANSLATOR_INITIAL_USERNAME`. Для существующей учётной записи повторный запуск сохраняет её пароль.

Если PostgreSQL уже запущен отдельно, создайте в нём базу и роль. Укажите адрес через `TRANSLATOR_DB_URL` в формате `jdbc:postgresql://localhost:5432/имя_базы`, а данные подключения через `TRANSLATOR_DB_USERNAME` и `TRANSLATOR_DB_PASSWORD`. Затем выполните команды запуска начиная с `npm.cmd`.

Для разработки интерфейса запустите Spring Boot и в отдельном терминале выполните `npm.cmd --prefix frontend run dev`. Vite откроет [локальный интерфейс](http://localhost:5173) и перенаправит запросы `/api` на сервер.
