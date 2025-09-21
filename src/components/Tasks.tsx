/**
 * Компонент списка задач
 * Отображает отфильтрованный список задач с возможностью поиска
 */
import { useSelector } from "react-redux";
import Task from "./Task"
import type { TasksReducer, SearchTasksReducer, TaskInterface as TaskType } from "../types";

const Tasks = () => {

    const tasks = useSelector((state: TasksReducer) => state.tasksReducer);
    const search = useSelector((state: SearchTasksReducer) => state.searchTasksReducer);

    /**
     * Функция фильтрации задач по поисковому запросу
     * @param taskEl - задача для проверки
     * @returns true если задача соответствует критериям поиска, false в противном случае
     */
    const filterItems = (taskEl: TaskType) => {
        let check = true;

        // Если есть поисковый запрос, проверяем соответствие текста задачи
        if (search.name) {
            check = check && taskEl.text.includes(search.name);
        }

        return check;
    };

    return (
        <ul className="tasks-list">
            {tasks.filter(filterItems).map(task => (<li className="task-elem" key={task.id}>
                <Task tasks={tasks} task={task} />
            </li>))}
        </ul>
    )
}

export default Tasks
