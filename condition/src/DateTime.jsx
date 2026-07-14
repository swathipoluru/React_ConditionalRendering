import {Component} from "react";
class DateTime extends Component{
    
    
    render(){

       var hour=new Date().getHours()
       var massage=""
        if(hour<12){
            massage="good morning"
        }else if(hour<18){
           massage="good afternoon"
        }else{
            massage="good evening"
        }

        return(

            <div>
                  <h2>{hour}</h2>
                  <h3>current massage:{massage}</h3>

            </div>
        )
    }
}
export default DateTime;