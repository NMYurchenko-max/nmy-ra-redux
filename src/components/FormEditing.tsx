/**
 * Компонент формы для добавления и редактирования задач
 * Поддерживает режимы добавления новой задачи и редактирования существующей
 */
import { useDispatch, useSelector } from "react-redux"
import type { ChangeEvent, FormEvent } from "react";

import { changedTaskService, addTaskService, cancelTaskService, editTaskService, edittingTaskService } from '../redux/actions/actionCreators'
import type { FormReducer, TasksReducer } from '../types'

const FormEditing = () => {

    const dispatch = useDispatch();

    const form = useSelector((state: FormReducer) => state.formReducer);

    const tasks = useSelector((state: TasksReducer) => state.tasksReducer);

    /**
     * Обработчик изменения значений в полях формы
     * @param e - событие изменения input элемента
     */
    const handleChange = ((e: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = e.target;

        dispatch(changedTaskService(name, value));
    });

    /**
     * Обработчик отправки формы
     * Проверяет данные и выполняет добавление или редактирование задачи
     * @param e - событие отправки формы
     */
    const handleSubmit = ((e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();

        // Проверяем, что заполнены все обязательные поля
        if (form.text && form.price) {
            // Проверяем, что цена является числом
            if (!isNaN(form.price)) {

                // Проверяем, что задача с таким текстом не существует
                let check = false;
                tasks.forEach(task => {
                    if (task.text == form.text) {
                        check = true
                    }
                })

                // Если задача не существует, добавляем или редактируем
                if (check == false) {
                    if (form.isEdit == false) {
                        // Режим добавления новой задачи
                        dispatch(addTaskService(form.text, Number(form.price)));
                    } else {
                        // Режим редактирования существующей задачи
                        dispatch(editTaskService(form.text, Number(form.price), form.index));
                    }

                    // Сбрасываем форму после успешного сохранения
                    dispatch(cancelTaskService());
                } else {
                    console.error("Такая задача уже существует!")
                }
            } else {
                console.error("Значение цены не является числом!")
            }
        } else {
            console.error('Не введены задача и цена!')
        }
    })

    /**
     * Обработчик отмены редактирования
     * Сбрасывает форму в режим добавления новой задачи
     */
    const oncancel = () => {
        dispatch(edittingTaskService('', '', false, 0));
    }

    return (
        <form className="form-editing" onSubmit={handleSubmit}>
            <input name='text' type="text" className="task-input" onChange={handleChange} value={form.text} />
            <input name='price' type="text" className="tast-price-input" onChange={handleChange} value={form.price} />
            <button type='submit' className="save-task">Save</button>
            {form.isEdit && <button type='button' onClick={oncancel} className="task-edit-cancel">Cancel</button>}
        </form>
    )
}

export default FormEditing
