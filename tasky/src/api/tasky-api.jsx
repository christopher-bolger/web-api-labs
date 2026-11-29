const host = import.meta.env.VITE_API_URL;

export const getTasks = async () => {
    const  res = await fetch(
        `${host}/api/tasks`
    )
        return res.json();
};

export const addTask = async(data) => {
    const res = await fetch(
        `${host}/api/tasks`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};

export const deleteTask = async (id) => {
    const res =  fetch(
        `${host}/api/tasks/${id}`,
        {
            method: 'DELETE'
        }
    )
    return res;
};

export const updateTask = async (data) => {
    const res = await fetch(
        `${host}/api/tasks/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};
