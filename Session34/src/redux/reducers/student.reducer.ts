import type { Student } from "../../utils/types"

const studentLocal = localStorage.getItem('students')

const studentInitial: Student[] = studentLocal ? JSON.parse(studentLocal) : []

type ActionTypes = {
    type: "ADD" | "EDIT" | "DELETE" | 'SEARCH' | "FILTER",
    payload: Student
}

const studentReducer = (state = studentInitial, action: ActionTypes) => {
   switch (action.type) {
    case "ADD":
        { const stuentClones = [...state, action.payload];
        
        localStorage.setItem("students", JSON.stringify(stuentClones))
        return stuentClones }
    
        case "DELETE": 
        { const filterStudent = state.filter(st=> st.id !== action.payload.id)

        localStorage.setItem("students", JSON.stringify(filterStudent))
        return filterStudent }

    
        case "SEARCH":
        {            
            const studentClones = [...state]
            if (action.payload.name){

                const searctStudent =  studentClones.filter((student) => 
                    (student.name ?? '').toLowerCase().includes((action.payload.name ?? '').toLowerCase())
                )
                return searctStudent
            } else {
                
                return studentInitial
            }

        }

        case "EDIT": {
            const updateStudent = state.map((student) => student.id === action.payload ? action.payload : student);
            localStorage.setItem("students", JSON.stringify(updateStudent));
            return updateStudent;
        }
   
    default:
        break;
    }
    return state
}

export default studentReducer