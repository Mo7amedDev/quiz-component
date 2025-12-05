import MyButton2 from "./otherComponents/myButton2";
import { Button } from "./ui/button";



export function MyCalendar({name}:{name:string}){

    return (
        <div>
            <Button>Click Here {name}</Button>
            <MyButton2/>
        </div>
    )
}