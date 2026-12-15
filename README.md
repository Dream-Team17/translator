# Translator

Приложение с формой входа и личной страницей. После успешного входа открывается страница «Добро пожаловать в Translator!». Кнопка «Выход» в правом верхнем углу завершает сессию и возвращает форму входа.

Сервер написан на Java и Spring Boot, интерфейс — на React, TypeScript и JavaScript. Учётные записи хранятся в PostgreSQL, пароли хешируются с BCrypt.

## Запуск в Docker на Ubuntu

Понадобятся [Docker Engine и плагин Docker Compose](https://docs.docker.com/engine/install/ubuntu/). Node.js, Java и Maven используются при сборке образов внутри Docker.

В каталоге проекта, где находится `compose.yaml`, подготовьте `.env` при первом запуске:

```bash
test -f .env || cp .env.example .env
nano .env
```

Задайте логин и пароль приложения в `TRANSLATOR_INITIAL_USERNAME` и `TRANSLATOR_INITIAL_PASSWORD`. Учётная запись создаётся при первом запуске с заданным паролем. Для существующей учётной записи используется её текущий пароль. `TRANSLATOR_DB_PASSWORD` задаёт пароль роли PostgreSQL. Если volume уже содержит базу, укажите текущий пароль этой роли.

Запустите Docker и соберите контейнеры:

```bash
sudo systemctl start docker
sudo docker compose up -d --build --wait
sudo docker compose ps
```

Откройте [http://localhost](http://localhost) на Ubuntu. На другой машине в локальной сети используйте `http://<IP-адрес-Ubuntu>`. С настройками из примера логин — `translator`, пароль — `TranslatorDemo2026!`. Nginx принимает HTTP на порту 80, отдаёт интерфейс React и передаёт запросы `/api/` в Spring Boot. Бэкенд подключается к PostgreSQL через сеть Compose. PostgreSQL хранит данные в именованном volume `postgres-data`.

Конфигурация [nginx/default.conf](nginx/default.conf) подключена к контейнеру `frontend` в режиме чтения. Чтобы применить изменения, проверьте конфигурацию и перезагрузите Nginx:

```bash
sudo docker compose exec frontend nginx -t && sudo docker compose exec frontend nginx -s reload
```

Посмотреть логи и остановить контейнеры можно так:

```bash
sudo docker compose logs --tail=100
sudo docker compose down
```

При обычной остановке через `down` volume сохраняется. Повторный запуск выполните командой `sudo docker compose up -d --build --wait`.

## Локальная разработка в Windows

Понадобятся JDK 21 или новее, Maven, Node.js 22.12 или новее и запущенный Docker Desktop с Docker Compose.

Из корня проекта выполните в PowerShell:

```powershell
docker compose -f compose.yaml -f compose.dev.yaml up -d --wait postgres
npm.cmd --prefix frontend ci
npm.cmd --prefix frontend run build
$env:TRANSLATOR_INITIAL_PASSWORD = 'TranslatorDemo2026!'
mvn.cmd spring-boot:run
```

Откройте [Translator](http://127.0.0.1:8080). При первом запуске с указанными настройками логин — `translator`, пароль — `TranslatorDemo2026!`. Можно выбрать свой пароль до первого запуска и указать свой логин через `TRANSLATOR_INITIAL_USERNAME`. Для существующей учётной записи повторный запуск сохраняет её пароль.

Если PostgreSQL уже запущен отдельно, создайте в нём базу и роль. Укажите адрес через `TRANSLATOR_DB_URL` в формате `jdbc:postgresql://localhost:5432/имя_базы`, а данные подключения через `TRANSLATOR_DB_USERNAME` и `TRANSLATOR_DB_PASSWORD`. Затем выполните команды запуска начиная с `npm.cmd`.

Для разработки интерфейса запустите Spring Boot и в отдельном терминале выполните `npm.cmd --prefix frontend run dev`. Vite откроет [локальный интерфейс](http://localhost:5173) и перенаправит запросы `/api` на сервер.
