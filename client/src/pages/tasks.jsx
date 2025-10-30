import CommonButton from '@/components/common-button'
import AddNewTask from '@/components/tasks/add-new-tasks';
import TaskItem from '@/components/tasks/task-item';
import { Skeleton } from '@/components/ui/skeleton';
import { TaskManagerContext } from '@/context';
import { deleteTasksApi, getAllTasksApi, updateTasksApi } from '@/services';
import { addNewTaskApi } from "@/services";
import React, { Fragment, useContext, useEffect, useState } from 'react'

function TaskPage() {

  const [showDialog, setShowDialog] = useState(false);
  const {
    taskList,
    setTaskList,
    loading,
    setLoading,
    user,
    taskFormData,
    currentEditedId,
    setCurrentEditedId,
  } = useContext(TaskManagerContext);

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

  async function handleSubmit(getData) {
    const response = currentEditedId !== null ? await updateTasksApi({
      ...getData,
      _id: currentEditedId,
      userId: user?._id,
    }) : await addNewTaskApi({
        ...getData,
        userId: user?._id
    });

    if(response) {
      fetchListOfTasks();
      setShowDialog(false);
      taskFormData.reset();
      setCurrentEditedId(null);
    }
  }
  
  async function handleDelete(getTaskId) {
    const response = await deleteTasksApi(getTaskId);

    if(response?.success){
      fetchListOfTasks();
    }
  }

  if(loading) return <Skeleton className={`w-full h-[550px] rounded-[6px] bg-black opacity-50`} />

  return (
    <Fragment>
      <div className="mb-5">
        <CommonButton 
          onClick={()=> setShowDialog(true)}
          buttonText={'Add New Task'}
        />
      </div>
      <div className="mt-5 flex flex-col">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {
            taskList?.length > 0 ?
              taskList.map((taskItem)=> (
                <TaskItem 
                  setShowDialog={setShowDialog} 
                  handleDelete={handleDelete} 
                  item={taskItem} 
                  setCurrentEditedId={setCurrentEditedId}
                  taskFormData={taskFormData}
                />)
              )
             : <h3>No tasks availabe. Please add.</h3>
          }
        </div>
      </div>
      <AddNewTask 
        showDialog={showDialog}
        setShowDialog={setShowDialog}
        handleSubmit={handleSubmit}
        taskFormData={taskFormData}
        currentEditedId={currentEditedId}
        setCurrentEditedId={setCurrentEditedId}
      />
    </Fragment>
  )
}

export default TaskPage