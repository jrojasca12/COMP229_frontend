import { useEffect, useState } from "react";

/**
 * Loads a list from the backend (e.g. `list` from api-project) once, when the
 * component mounts. Used by the public pages: they hold no static data.
 */
function useList(listFunction) {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        listFunction()
            .then((res) => {
                if (res.success) {
                    setItems(res.data || []);
                }
                else {
                    setErrorMsg(res.message);
                }
            })
            .catch((err) => setErrorMsg(err.message))
            .finally(() => setIsLoading(false));
    }, [listFunction]);

    return { items, isLoading, errorMsg };
}

export default useList;
