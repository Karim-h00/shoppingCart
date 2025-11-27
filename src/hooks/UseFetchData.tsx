import { useState, useEffect } from "react"

export function useFetchData<Type>(url: string) {

    const [data, setData] = useState<Type|null>();
    const [isLoading, setIsLoading] = useState<Boolean>(false);
    const [error, setError] = useState<string | null>();
    const [success, setSuccess] = useState(Boolean)
    
    useEffect(() => {
        const abortController = new AbortController();

        async function fetchData() {
            setIsLoading(true)
            setError(null)
            setSuccess(false)

            try {
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error(`HTTP error! stats: ${res.status}`)
                }
                const data = await res.json();
                setData(data)
                setSuccess(true)
            } catch (err) {
                if(err instanceof Error && err.name === 'AbortError'){
                    console.log("fetch aborted")
                    setSuccess(false)
                } else {
                    setError(err instanceof Error ? err.message : 'An error occured');
                    setSuccess(false)
                }
            } finally {
                setIsLoading(false)
            }
        }
        fetchData();

        return ()=>{
            abortController.abort();
        }
    }, [url])

    return {data, isLoading, error, success}
}