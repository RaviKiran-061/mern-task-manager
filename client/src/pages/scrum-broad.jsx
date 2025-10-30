import { TaskManagerContext } from '@/context';
import React, { Fragment, useContext, useEffect } from 'react'
import { getAllTasksApi, updateTasksApi } from '@/services';
import { scrumBoardOptions } from '@/config';
import CommonCard from '@/components/common-card';

function ScrumBoardPage() {

  const { user, taskList, setTaskList, setLoading } = useContext(TaskManagerContext)

  async function fetchListOfTasks() {
    setLoading(true);
    const response = await getAllTasksApi(user?._id);
    if(response?.success) {
      setTaskList(response?.taskList);
      setLoading(false);
    }
  }

  useEffect(()=> {
    if(user !== null) fetchListOfTasks();
  }, [user]);


  function renderTodoByStatus() {
    const taskStatuses = {
      todo: [],
      inProgress: [],
      block: [],
      review: [],
      done: [],
    }
    taskList.forEach(taskItem => {
      taskStatuses[taskItem.status]?.push(
        <div 
          onDragStart={
            taskItem.status !== 'done' 
              ? (event) => onDragStart(event, taskItem._id) 
              : null
          }
          className='mb-2'
          draggable={taskItem?.status !== 'done' ? true : false}
        >
          <CommonCard 
            extraStyles={taskItem?.status === 'done' ? 'line-through' : ''} 
            title={taskItem?.title} 
            description={scrumBoardOptions.find(boardOption => boardOption.id === taskItem?.status).label} 
          />
        </div>
      );
    });

    return taskStatuses;
  }


  function onDragStart(event, getTaskId) {
    event.dataTransfer.setData('id', getTaskId);
  }

  async function updateTaskByStatus(getTask) {
    await updateTasksApi(getTask);
    await fetchListOfTasks();
  }

  function onDrop(event, getCurentStatus) {
    const getDraggedTaskId = event.dataTransfer.getData('id');

    let findCurrentTask = taskList.find(item=> item._id.toString() === getDraggedTaskId);
  
    findCurrentTask = {
      ...findCurrentTask,
      status: getCurentStatus
    }

    updateTaskByStatus(findCurrentTask);
  }


  return (
    <Fragment>
      <div className="grid grid-cols-5 gap-2 h-full">
        {
          scrumBoardOptions.map(item => 
            <div 
              key={item?.id} 
              className='border border-[#0f0303] rounded overflow-auto'
              onDrop={(event)=> onDrop(event, item.id)}
              onDragOver={(event)=> event.preventDefault()}
            >
              <div className='px-1 py-3 text-center bg-black border-none mb-3'>
                <h3 className="text-2xl font-bold text-white">{item.label}</h3>
              </div>
              <div className='p-3'>{renderTodoByStatus()[item?.id]}</div>
            </div>
          )
        }
      </div>
    </Fragment>node_modules
  )
}

export default ScrumBoardPage