export const github='https://github.com/BigCapybara638'
export const email='sp2007pavlov@yandex.ru'
export function content(en:boolean){
 const t=(ru:string,eng:string)=>en?eng:ru
 const name=t('Семён Павлов','Semyon Pavlov')
 const projects=[
 {id:'ax',title:'Axentris Analytics',areas:['Multiplatform','Backend'],stack:'Kotlin Multiplatform · Ktor · PostgreSQL · Docker',
 summary:t('Аналитика продаж и планирование поставок для Ozon и Wildberries.','Sales analytics and supply planning for Ozon and Wildberries.'),
 role:t('Единственный разработчик','Sole developer'),
 work:t('Создал веб- и десктопное приложение, в котором команда видит остатки, рассчитывает закупки и распределяет товары по складам. Собираю требования, проектирую базу данных и API, настраиваю тесты и автоматическое развёртывание.','Built a web and desktop app for inventory tracking, purchasing and warehouse allocation. I gather requirements, design the database and API, and manage testing and deployment.'),
 detail:t('Изолировал ошибки при проверке поставок. Если Ozon отклоняет запрос по одному кластеру, команда всё равно получает результаты по остальным.','I isolated failures in shipment checks. When Ozon rejects a request for one cluster, the team still gets the results for the others.')},
 {id:'em',title:'EmTalk',areas:['Android','Multiplatform'],stack:'Kotlin · Jetpack Compose · MVI · Compose Multiplatform',
 summary:t('Подписки, донаты и общий UI Kit для мобильных приложений.','Subscriptions, donations and a shared UI kit for mobile apps.'),
 role:t('Android-разработчик в продуктовой команде','Android developer on a product team'),
 work:t('Реализовал экран подписки от загрузки тарифов до перехода к оплате. Вместе с дизайнерами, бэкендом и QA работал над интерфейсом и его поведением при загрузке данных.','Implemented the subscription screen from fetching plans through checkout. Worked with designers, backend engineers and QA on the UI and its loading states.'),
 detail:t('Разработал функцию донатов, которую затем использовали и в других продуктах компании. Добавил цветовую тему в общий UI Kit и перевёл на неё компоненты приложения.','Built a donation feature that other company products adopted. Added a color theme to the shared UI kit and migrated app components to it.')},
 {id:'call',title:'Companion',areas:['Android','Backend'],stack:'Android · Kotlin · WebRTC · TURN · Python',
 summary:t('Сервис аудиозвонков с отдельными приложениями для двух участников.','Voice calls with a dedicated Android app for each participant.'),
 role:t('Разработчик сервиса звонков','Voice application developer'),
 work:t('Разработал два Android-клиента с независимыми сессиями. Вынес авторизацию и общие элементы интерфейса в библиотеку. Подключил звонки через WebRTC и TURN к серверной части на Python.','Built two Android clients with independent sessions, a shared authentication and UI library, and WebRTC calling with TURN and a Python backend.'),
 detail:t('Реализовал звонки в фоне и статистику соединения. При потере сети приложение показывает восстановление связи и сохраняет выбранный статус доступности.','Implemented background calls and live connection stats. During a network interruption, the app shows reconnection progress and preserves the availability setting.')},
 {id:'vpn',title:'Platinum VPN',areas:['Android','Multiplatform'],stack:'Kotlin Multiplatform · Compose · Android · Windows',
 summary:t('VPN-клиент для Android и Windows с диагностикой соединения.','A VPN client for Android and Windows with connection diagnostics.'),
 role:t('Мультиплатформенный разработчик','Multiplatform developer'),
 work:t('Разработал клиент на Kotlin Multiplatform. Добавил управление подписками, диагностику подключения и установщик для Windows.','Built a Kotlin Multiplatform client with subscription management, connection diagnostics and a Windows installer.'),
 detail:t('На Windows запуск подключения выполняет системная служба. Перед показом статуса «Подключено» клиент проверяет, проходит ли трафик.','A Windows service starts the connection. The client verifies traffic flow before showing a connected state.')},
 {id:'kb',title:'KnowledgeBase',areas:['Backend'],stack:'Go · SQLite · Tiptap · Docker',repo:'KnowledgeBase',
 summary:t('Внутренняя база знаний Axentris с поиском и редактором статей.','Internal knowledge base for Axentris with search and an article editor.'),
 role:t('Разработчик веб-приложения','Web application developer'),
 work:t('Сделал редактор с таблицами и изображениями, полнотекстовый поиск и личные черновики. Подключил приложение к общей инфраструктуре Axentris.','Built an editor with tables and images, full-text search and private drafts. Integrated the application into the Axentris infrastructure.'),
 detail:t('При публикации проверяется версия статьи. Если другой автор уже внёс изменения, правки остаются в личном черновике.','Publishing checks the article version. If another author has made changes, the edits stay in a private draft.')},
 {id:'task',title:'TaskManager',areas:['Android','Multiplatform'],stack:'Kotlin Multiplatform · Android · iOS · Desktop',repo:'TaskManager',
 summary:t('Менеджер задач для телефонов и компьютеров на общей кодовой базе.','A task manager for phones and desktops with a shared codebase.'),
 role:t('Автор открытого проекта','Open-source project author'),
 work:t('Создал демонстрационное приложение для управления задачами на Android, iOS, Windows, macOS и Linux.','Built a demo task manager for Android, iOS, Windows, macOS and Linux.'),
 detail:t('В открытом репозитории можно изучить, как устроена общая кодовая база и как она связана с отдельными платформами.','The public repository shows how the shared codebase connects to individual platforms.')}
 ]
 const jobs=[
 ['Axentris','Full-Stack Kotlin Engineer',t('Веду разработку системы для маркетплейсов от сбора требований до релиза. Поддерживаю инфраструктуру, базу знаний и бота на n8n с ИИ-агентом для общения с поставщиком.','Own development of a marketplace platform from requirements to release. I maintain its infrastructure, a knowledge base and an n8n bot with an AI agent for supplier communication.')],
 ['EmTalk',t('Android-разработчик','Android Developer'),t('В продуктовой команде разрабатываю подписки и донаты, интегрирую API и внедряю общий UI Kit для приложений на Kotlin Multiplatform.','Build subscriptions and donations on a product team, integrate APIs and adopt a shared UI kit across Kotlin Multiplatform apps.')]]
 return {name,t,projects,jobs}
}
export type Project=ReturnType<typeof content>['projects'][number]
