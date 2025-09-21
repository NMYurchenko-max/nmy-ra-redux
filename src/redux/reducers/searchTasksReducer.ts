/**
 * Редьюсер для управления состоянием поиска задач
 * Обрабатывает изменения поискового запроса
 */
import { SEARCH_CHANGE_FIELD_SERVICE } from "../actions/actionTypes";
import type { SearchTasksAction } from '../../types'

const initialState = { name: "" };

/**
 * Редьюсер для управления состоянием поиска задач
 * @param state - текущее состояние поиска
 * @param action - действие для обработки
 * @returns новое состояние поиска
 */
export default function searchTasksReducer(state = initialState, action: SearchTasksAction) {
    switch (action.type) {
        /**
         * Изменение поискового запроса
         * Обновляет значение поискового поля
         */
        case SEARCH_CHANGE_FIELD_SERVICE: {
            const { name, value } = action.payload;

            return { ...state, [name]: value };
        }

        /**
         * Возвращает текущее состояние для неизвестных действий
         */
        default:
            return state;
    }
}
