import { addNewTaskFormControls } from "@/config";
import CommonDialog from "../common-dialog";
import { TaskManagerContext } from "@/context";


function AddNewTask({ 
    showDialog, 
    setShowDialog, 
    handleSubmit, 
    taskFormData, 
    currentEditedId, 
    setCurrentEditedId 
}) {

    return (  
        <CommonDialog 
            formControls={addNewTaskFormControls}
            showDialog={showDialog}
            onOpenChange={()=>{
                setShowDialog(false);
                currentEditedId ? taskFormData.reset() : null;
                setCurrentEditedId(null);
            }}
            title={currentEditedId ? 'Edit Task' : 'Post new Task'}
            btnText={'Add'}
            handleSubmit={handleSubmit}
            formData={taskFormData}
        />
    );
}

export default AddNewTask;

