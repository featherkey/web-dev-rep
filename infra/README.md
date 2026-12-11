# Подключаем инфраструктуру

## Запуск и команды

Установить зависимости:
yarn install

Проверить типы:
yarn typecheck

Запустить сборку:
yarn build

Запустить в режиме разработки:
yarn dev

Запустить сервер (обновляется страница):
yarn serve

Проверить линтинг:
yarn lint

Автоисправить ошибки линтера:
yarn lint:fix

Проверить форматирование:
yarn format

Автоисправить форматирование:
yarn format:fix

Запустить тесты:
yarn test

## Ответы на вопросы

### Менеджер пакетов

Использован Yarn (версия 4.18.1, зафиксирована в packageManager и engines).

Почему:
* Yarn надёжный и быстрый, вы говорили что лучше чем npm.
* Команда yarn init быстро создает package.json.

Также используется nvm с файлом .nvmrc, с v24.

В package.json тоже версия указана.

### TypeScript

Подключёна версия 6.0.2.

В tsconfig.json ужесточены проверки типов и работа с импортами и экспортами:
* "strict": true
* "module": "esnext", "target": "esnext"
* "verbatimModuleSyntax": true, "isolatedModules": true
* "noUncheckedIndexedAccess": true, "exactOptionalPropertyTypes": true
* "skipLibCheck": true

Типы данных приложения (src/index.ts):
* Credentials: { email: string, password: string } - хранит учётные данные пользователя
* ValidationResult: { isValid: boolean, errorMessage?: string } - хранит результат валидации полей

### Сборщик

Сборщик обычный компилятор TypeScript tsc для сборки и live-server для сервера.

Почему: вполне достаточно обычной компиляции TypeScript. Пока все очень просто, нет сложных зависимостей, нужно только скомпилировать TS в JS и открыть HTML в браузере.

### Линтер

Использован ESLint 10 с конфигурацией flat config.

* @eslint/js: базовые правила для JS
* typescript-eslint: правила для TypeScript

Конфигурация:
* js/recommended: рекомендуемые правила для JavaScript
* typescript-eslint.configs.recommended: рекомендуемые правила для TypeScript

Почему: ESLint это стандарт для линтера. Готовая рекомендуемая конфигурация отлично покрывает главные проблемы кода.

### Форматтер

Использован Prettier 3

Подробнее:
* singleQuote: true - только одинарные кавычки
* trailingComma: 'es5' - запятые в конце списков
* tabWidth: 2 - отступ 2 пробела
* semi: true - точки с запятой ставит
* printWidth: 100 - ширина строки 100 символов
* bracketSpacing: true - пробелы в скобках вокруг объектов
* arrowParens: 'avoid' - убирает скобки вокруг одного параметра стрелочной функции

Почему: Prettier очень популярный форматтер. Сам меняет оформление кода. Удобно.

### Фреймворк тестирования

Использован Vitest 5 с окружением jsdom.

Подробнее:
* environment: 'jsdom' - симуляция DOM для тестирования функций
* globals: true - 'describe', 'it', 'expect' сразу импортированы
* include: ['src/**/*.test.ts'] - ищет файлы тестов по маске

Почему: Vitest быстрый и популярный, поддерживает TypeScript сразу.