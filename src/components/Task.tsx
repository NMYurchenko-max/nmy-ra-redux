/**
 * Компонент отдельной задачи
 * Отображает задачу с кнопками редактирования и удаления
 */
import { useDispatch } from "react-redux"
import { edittingTaskService, removeTaskService } from "../redux/actions/actionCreators";
import type { TaskInterface } from "../types";

const Task = ({ task, tasks }: { task: TaskInterface, tasks: TaskInterface[] }) => {

    const dispatch = useDispatch();

    /**
     * Находим индекс текущей задачи в массиве задач
     * Необходим для корректного редактирования
     */
    const index = tasks.findIndex(taskEl => taskEl.id == task.id);

    /**
     * Обработчик редактирования задачи
     * Переводит форму в режим редактирования с данными текущей задачи
     */
    const onEdit = () => {
        dispatch(edittingTaskService(task.text, Number(task.price), true, index));
    }

    /**
     * Обработчик удаления задачи
     * Удаляет задачу и сбрасывает форму в режим добавления
     */
    const onRemove = () => {
        dispatch(removeTaskService(task.id));
        dispatch(edittingTaskService('', '', false, 0));
    }

    return (
        <div className="task">
            <p className="task-text">{task.text}</p>
            <span className="task-price">{task.price}</span>
            <button type='button' className="edit" onClick={onEdit}>✎</button>
            <button type='button' className="delete-task" onClick={onRemove}>x</button>
        </div>
    )
}

export default Task
