export const signUpFormControls = [
    {
        id: 'name',
        label: 'Name',
        placeholder: 'Enter your name',
        componentType: 'input',
        type: 'text',
    },
    {
        id: 'email',
        label: 'Email',
        placeholder: 'Enter your email',
        componentType: 'input',
        type: 'email',
    },
    {
        id: 'password',
        label: 'Password',
        placeholder: 'Enter your password',
        componentType: 'input',
        type: 'password',
    },
];

export const signInFormControls = [
    {
        id: 'email',
        label: 'Email',
        placeholder: 'Enter your email',
        componentType: 'input',
        type: 'email',
    },
    {
        id: 'password',
        label: 'Password',
        placeholder: 'Enter your password',
        componentType: 'input',
        type: 'password',
    },
];

export const scrumBoardOptions = [
    {
        id: 'todo',
        label: 'TO DO',
    },
    {
        id: 'inProgress',
        label: 'In Progress',
    },
    {
        id: 'block',
        label: 'Blocked',
    },
    {
        id: 'review',
        label: 'Review',
    },
    {
        id: 'done',
        label: 'Done',
    },
];

export const addNewTaskFormControls = [
    {
        id: 'title',
        type: 'text',
        label: 'Title',
        placeholder: 'Enter title',
        componentType: 'input'
    },
    {
        id: 'description',
        type: 'text',
        label: 'Description',
        placeholder: 'Enter description',
        componentType: 'input'
    },
    {
        id: 'status',
        label: 'Status',
        placeholder: 'Enter status',
        componentType: 'select',
        options: scrumBoardOptions,
    },
    {
        id: 'priority',
        label: 'Priority',
        placeholder: 'Enter priority',
        componentType: 'select',
        options: [
            {
                id: 'low',
                label: 'Low',
            },
            {
                id: 'medium',
                label: 'Medium',
            },
            {
                id: 'high',
                label: 'High',
            },
        ]
    },
];
