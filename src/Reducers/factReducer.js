const initial={
    loading:false,
    fact:"",
    error:""
}

export function factRducer(state=initial,action){
   switch(action.type){
     case "fact/loading":
        return {...state,loading:true}
     case "fact/success":
        return {...state,loading:false,fact: action.payload}   
     case "fact/error":
        return {...state,loading:false,error:action.payload}   
     default :
      return state   
   }
}