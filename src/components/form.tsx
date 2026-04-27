// import { useState, type ChangeEvent, type FormEvent } from "react";

// const Form = () => {
//   const [firstname, setFirstname] = useState<string>("");

//   const handleFirstname = (event: ChangeEvent<HTMLInputElement>) => {
//     setFirstname(event.target.value);
//   };

//   const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     alert(` nagap oktam nagap ${firstname}`)
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         name="firstname"
//         value={firstname}
//         onChange={handleFirstname}
//       />
//       Name: {firstname}
//       <button type="submit">Submit</button>
//     </form>
//   );
// };

// export default Form;
import { useState, type ChangeEvent,type FormEvent } from "react";
const Form=()=>{
    // const [firstname,setFirstname]= useState("")
    // const [lastname,setLastname]= useState("")
    const [formValues,setFormValues]=useState({
        firstname:'',
        lastname:' ',
        age:' ',
        gmail:' '
    })
    // const handleFirstname=(event:ChangeEvent<HTMLInputElement>)=>{
        // setFirstname(event.target.value)
    // }
    // const  handLastname=(event:ChangeEvent<HTMLInputElement>)=>{
        // setFirstname(event.target.value)
    // }
    const handleFormChange=(event:ChangeEvent<HTMLInputElement>)=>{
        setFormValues({
            ...formValues, [event.target.name]:event.target.value
        })

    }
    const handleSubmit=(event:FormEvent<HTMLFormElement>)=>{
        event.preventDefault()
        console.log(formValues)
        console.log(`${formValues.firstname} ${formValues.lastname} ${formValues.age} ${formValues.gmail}`)
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="firstname" id="" value={formValues.firstname} onChange={handleFormChange}/>
            <input type="text" name="lastname" id="" value={formValues.lastname} onChange={handleFormChange}/>
            <input type="number" name="age" id="" value={formValues.age} onChange={handleFormChange}/>
            <input type="text" name="gmail" id="" value={formValues.gmail} onChange={handleFormChange}/>
            <input type="submit" name="" id="" />
        </form>
    )
}
export default Form