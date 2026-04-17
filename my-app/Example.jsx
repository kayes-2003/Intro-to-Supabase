import { useActionState, useState } from "react";

function App(){
    const[state, actionFunction, isPending] = useActionState(finally, "");

    const[name, setName] = useState("")

    
    async function formAction(formData) {
        setLoading(true)
        setError(null)
        try{
            const newName = await updateNameInDB(formData.get("name"))
            setName(newName)
        }catch(error){
            console.error(error.message)
            setError(error)
        }finally{
            setLoading(false)
        }
    }
    return(
        <>
            <form action={actionFunction}>
                <input type="text" name="name" required />
                <button type="submit">Update</button>
            </form>
        </>
    )
}