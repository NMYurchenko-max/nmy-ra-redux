/**
 * Редьюсер для управления состоянием формы редактирования задач
 * Обрабатывает действия: редактирование, отмена и изменение полей формы
 */
import type { FormReducerAction } from '../../types'

const initialState = { text: "", price: "", isEdit: false, index: 0 };

import { EDITTING_TASK_SERVICE, CANCEL_TASK_SERVICE, CHANGED_TASK_SERVICE } from '../actions/actionTypes'

/**
 * Редьюсер для управления состоянием формы редактирования задач
 * @param state - текущее состояние формы
 * @param action - действие для обработки
 * @returns новое состояние формы
 */
export default function formReducer(state = initialState, action: FormReducerAction) {
    switch (action.type) {
        /**
         * Установка задачи в режим редактирования
         * Заполняет форму данными выбранной задачи
         */
        case EDITTING_TASK_SERVICE: {
            const { text, price, isEdit, index } = action.payload;

            return { ...state, text, price, isEdit, index };
        }

        /**
         * Отмена редактирования или сброс формы
         * Возвращает форму в начальное состояние
         */
        case CANCEL_TASK_SERVICE:
            return initialState;

        /**
         * Изменение значения поля в форме
         * Динамически обновляет указанное поле формы
         */
        case CHANGED_TASK_SERVICE: {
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
