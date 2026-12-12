let apiURL = import.meta.env.VITE_APP_APIURL;

const list = async () => {
    // Retrieve the list of services
    try {
        let response = await fetch(apiURL + "/api/services",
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

const create = async (service) => {
    // Add a new service
    try {
        let response = await fetch(apiURL + "/api/services",
            {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(service)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const update = async (id, service) => {
    // Update a existing service
    try {
        let response = await fetch(apiURL + "/api/services/" + id,
            {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    
                },
                body: JSON.stringify(service)
            }
        );

        return response.json();

    } catch (error) {
        console.log(error);
    }
}

const remove = async (id) => {
    // Delete a service
    try {
        let response = await fetch(apiURL + "/api/services/" + id, {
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
    // Delete a service
    try {
        let response = await fetch(apiURL + "/api/services/" + id, {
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