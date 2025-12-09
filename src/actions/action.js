export function getFact(){
    return async function(dispatch,getState) {
        dispatch({type:"fact/loading"})

        try{
         const res= await fetch("https://catfact.ninja/fact")
         const data= await res.json()

         dispatch({type:"fact/success",payload: data.fact})
      } catch(error){
         dispatch({type:"fact/error",payload:error.message})
      }

      }
}