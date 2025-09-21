/**
 * Интерфейс для представления задачи
 */
export interface TaskInterface {
    /** Уникальный идентификатор задачи */
    id: string,
    /** Текст/название задачи */
    text: string,
    /** Цена/стоимость задачи */
    price: number
}

/**
 * Состояние редьюсера для поиска задач
 */
export interface SearchTasksReducer {
    searchTasksReducer: {
        /** Текущее значение поискового запроса */
        name: string
    }
}

/**
 * Состояние редьюсера для формы редактирования
 */
export interface FormReducer {
    formReducer: {
        /** Текст задачи в форме */
        text: string,
        /** Цена задачи в форме */
        price: number,
        /** Флаг режима редактирования */
        isEdit: boolean,
        /** Индекс редактируемой задачи */
        index: number
    }
}

/**
 * Состояние редьюсера для списка задач
 */
export interface TasksReducer {
    tasksReducer: TaskInterface[]
}

/**
 * Действие для редьюсера формы
 */
export interface FormReducerAction {
    /** Тип действия */
    type: string,
    /** Данные действия */
    payload: {
        /** Текст задачи */
        text: string,
        /** Цена задачи */
        price: number,
        /** Флаг режима редактирования */
        isEdit: boolean,
        /** Индекс задачи */
        index: number,
        /** Имя поля формы */
        name: string,
        /** Значение поля формы */
        value: string
    }
}

/**
 * Действие для редьюсера поиска
 */
export interface SearchTasksAction {
    /** Тип действия */
    type: string,
    /** Данные действия */
    payload: {
        /** Имя поля поиска */
        name: string,
        /** Значение поля поиска */
        value: string
    }
}

/**
 * Действие для редьюсера задач
 */
export interface TasksReducerAction {
    /** Тип действия */
    type: string,
    /** Данные действия */
    payload: {
        /** Текст задачи */
        text: string,
        /** Цена задачи */
        price: number,
        /** Индекс задачи */
        index: number,
        /** ID задачи */
        id: string
    }
}
