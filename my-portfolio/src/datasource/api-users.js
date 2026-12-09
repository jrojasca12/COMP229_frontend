let apiURL = import.meta.env.VITE_APP_APIURL;

const list = async () => {
    // Retrieve the list of users
    try {
        let response = await fetch(apiURL + "/api/users",
            {
                method: "GET",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const create = async (user) => {
    // Add a new user
    try {
        let response = await fetch(apiURL + "/api/users",
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(user)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const update = async (id, user) => {
    // Update a existing user
    try {
        let response = await fetch(apiURL + "/api/users/" + id,
            {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(user)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const remove = async (id) => {
    // Delete a user
    try {
        let response = await fetch(apiURL + "/api/users/" + id, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                
            },
        });

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const getone = async (id) => {
    // Delete a user
    try {
        let response = await fetch(apiURL + "/api/users/" + id, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                
            },
        });

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

export { list, create, update, remove, getone }