/**
 * Редьюсер для управления списком задач
 * Обрабатывает операции: добавление, редактирование и удаление задач
 */
import { v4 as uuidv4 } from 'uuid';

import { ADD_TASK_SERVICE, EDIT_TASK_SERVICE, REMOVE_TASK_SERVICE } from '../actions/actionTypes'
import type { TaskInterface, TasksReducerAction } from '../../types'

/**
 * Начальное состояние с предустановленными задачами для демонстрации
 */
const initialState: TaskInterface[] = [
    { id: uuidv4(), text: "Замена стекла", price: 21000 },
    { id: uuidv4(), text: "Замена дисплея", price: 25000 },
    { id: uuidv4(), text: "Замена аккумулятора", price: 4000 },
    { id: uuidv4(), text: "Замена микрофона", price: 2500 }
];

/**
 * Редьюсер для управления списком задач
 * @param state - текущее состояние списка задач
 * @param action - действие для обработки
 * @returns новое состояние списка задач
 */
export default function tasksReducer(state = initialState, action: TasksReducerAction) {
    switch (action.type) {

        /**
         * Добавление новой задачи в список
         * Создает задачу с уникальным ID и добавляет в конец списка
         */
        case ADD_TASK_SERVICE: {
            const { text, price } = action.payload;

            return [...state, { id: uuidv4(), text, price }]
        }

        /**
         * Редактирование существующей задачи
         * Заменяет задачу по указанному индексу с сохранением ID
         */
        case EDIT_TASK_SERVICE: {
            const { text, price, index } = action.payload;

            return [
                ...state.slice(0, index),
                { id: state[index].id, text, price },
                ...state.slice(index + 1),
            ]
        }

        /**
         * Удаление задачи из списка
         * Фильтрует список задач, исключая задачу с указанным ID
         */
        case REMOVE_TASK_SERVICE: {
            const { id } = action.payload;

            const filterTask = state.filter(task => task.id !== id)

            return [...filterTask]
        }

        /**
         * Возвращает текущее состояние для неизвестных действий
         */
        default:
            return state;
    }
}
