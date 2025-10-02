import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { TaskType } from '../types/TaskType';
import { getTask, toggleTask, deleteTask, updateTask } from '../services/task';

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<TaskType[]>([]);

  const fetchTasks = async () => {
    try {
      const response = await getTask();
      tasks.value = response.data.data;
    } catch (error) {
      console.error('Erro ao buscar tarefas', error);
    }
  };

  const destroyTask = async (taskId: number) => {
  try {
    await deleteTask(taskId);
    tasks.value = tasks.value.filter(p => p.id !== taskId);
  } catch (error) {
    console.error('Erro ao deletar tarefa', error);
  }
}

const toggleTaskStatus = async (task: TaskType) => {
  try {
    const response = await toggleTask(task.id);

    const taskItem = tasks.value.find(t => t.id === task.id);
    if (taskItem) {
      taskItem.completed = response.data.completed;
    }

  } catch (error) {
    console.error('Erro ao alternar status', error);
  }
};

const editTask = async (taskId: number, payload: { title: string; description: string; completed: boolean|undefined}) => {
  try {
    await updateTask(taskId, payload);
    const taskItem = tasks.value.find(t => t.id === taskId);
    if (taskItem) {
      taskItem.title = payload.title;
      taskItem.description = payload.description;
      taskItem.completed = payload.completed;
    }
  } catch (error) {
    console.error('Erro ao editar tarefa:', error);
    alert('Não foi possível atualizar a tarefa.');
  }
};


  return { tasks, fetchTasks, toggleTaskStatus, destroyTask, editTask };
});
