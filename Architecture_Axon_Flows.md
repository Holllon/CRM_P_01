# Шаг 6. Информационная Архитектура и Итоги UX-моделирования
**Продукт:** Axon CRM — Модуль Visual Flows Builder

Опираясь на PRD из Шага 5, мы переводим собранные бизнес-требования в жесткую структуру для дизайн-решений и разработки (Design Handoff).

---

## 1. Карта продукта (Information Architecture)
Описывает иерархию нового модуля автоматизаций внутри глобальной CRM.

```mermaid
graph TD
    A[Axon CRM Main App] --> B[Automations Module]
    
    B --> C[Flows Dashboard]
    C --> C1[Metric Cards Area]
    C --> C2[Active Flows List]
    C2 --> C3[Flow Card w/ Tags]
    
    B --> D[Template Gallery Modal]
    D --> D1[Category Tabs: Sales, Support, etc.]
    D --> D2[Template Preview Card]
    
    B --> E[Workflow Canvas]
    E --> E1[Top Toolbar Settings/Publish]
    E --> E2[Node Library Left Panel]
    E --> E3[Block Config Right Panel]
    E3 --> E4[Dynamic Input Fields]
    
    B --> F[Global Run Logs]
    F --> F1[Execution Table]
    F1 --> F2[JSON Payload Modal Error/Success]
```

---

## 2. 5 Ключевых Пользовательских Сценариев (User Flows)

Вы правы — двух сценариев недостаточно для покрытия ядра системы. Вот 5 полных флоу, на которых мы сосредоточим разработку:

### Флоу 1: Быстрый старт (Создание из Галереи шаблонов)
**Фокус:** Снижение порога входа ("Ага-момент").
*Пользователь выбирает шаблон -> Холст грузит готовый граф -> Пользователь меняет 1 настройку -> Publish.*

### Флоу 2: Сборка кастомной логики с нуля (Core Builder Flow)
**Фокус:** Взаимодействие с UI (Drag-and-Drop) базы.
*Пользователь открывает пустой холст -> Тянет блок триггера из левой панели -> Тянет блок действия -> Тянет связь (Connector) между ними -> Заполняет правую конфиг-панель -> Сохраняет как Draft.*

### Флоу 3: Тесовый прогон перед публикацией (Test Run)
**Фокус:** Безопасность и отсутствие страха сломать продакшен.
*Пользователь жмет "Test Flow" на холсте -> Система запрашивает тестовый инпут (Mock Data) -> Анимация бегущей точки по узлам -> Узлы подсвечиваются зеленым -> Publish.*

### Флоу 4: Отладка упавшего потока (Troubleshooting)
**Фокус:** Скорость решения проблем IT-админами.
*Сработал баг во внешнем API -> В Run Logs появилась красная строка -> Пользователь кликает на неё -> Читает JSON-ответ ошибки -> Кликает "Edit Flow" в модалке -> Оказывается на сломанном узле в Canvas.*

### Флоу 5: Управление жизненным циклом потока на Dashboard (Management)
**Фокус:** Порядок в системе и оперативное управление.
*Пользователь на Дашборде кликает по тегу `#sales` -> Список фильтруется -> Выбирает поток 'Lead Routing' -> Жмет Pause (Toggle) -> Поток прекращает слушать триггеры.*

---

Для наглядности, Mermaid-схема для наиболее сложного **Флоу 2 (Сборка с нуля)**:
```mermaid
sequenceDiagram
    participant U as RevOps (Анна)
    participant N as Node Library (Лево)
    participant C as Canvas
    participant P as Config Panel (Право)
    
    U->>N: Захватывает узел "Send Slack Message"
    N->>C: Drag-and-drop событие
    U->>C: Бросает (Drop) узел на холст
    C->>P: Авто-фокус на добавленном узле
    P->>U: Открывает формы: Канал, Текст
    U->>C: Тянет соединитель от триггера к новому узлу
    C->>C: Проверяет валидность (запрет циклов)
    C-->>U: Связь установлена (зеленая линия)
```

---

## 3. Список UI-компонентов (Design System Requirements)
Эти компоненты должны быть переданы разработчикам и добавлены в Figma.

**Атомы (Atoms):**
- `TagBadge` (Тэги с поддержкой hover-стейта для фильтрации).
- `StatusDot` (Pulse-индикатор).
- `CanvasConnector` (SVG bezier сплайн).

**Молекулы (Molecules):**
- `DashboardMetricCard` (Карточка со статистикой).
- `TemplateMiniCard` (Превью-карточка из галереи).
- `FlowNodeBlock` (Визуальный узел: Иконка + Заголовок + Порты ввода/вывода).
- `LogTableRow` (Строка таблицы).
- `CanvasMiniMap` (Мини-карта холста в левом нижнем углу).

**Организмы (Organisms):**
- `TemplateGalleryModal` (Модальное окно сетки шаблонов).
- `BlockConfigPanel` (Slide-over окно справа).
- `ReactFlowCanvas` (Wrapper для drag-and-drop логики).
