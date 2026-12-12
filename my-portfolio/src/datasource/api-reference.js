let apiURL = import.meta.env.VITE_APP_APIURL;

const list = async () => {
    // Retrieve the list of references
    try {
        let response = await fetch(apiURL + "/api/references",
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

const create = async (reference) => {
    // Add a new reference
    try {
        let response = await fetch(apiURL + "/api/references",
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(reference)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const update = async (id, reference) => {
    // Update a existing reference
    try {
        let response = await fetch(apiURL + "/api/references/" + id,
            {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(reference)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const remove = async (id) => {
    // Delete a reference
    try {
        let response = await fetch(apiURL + "/api/references/" + id, {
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
    // Delete a reference
    try {
        let response = await fetch(apiURL + "/api/references/" + id, {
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