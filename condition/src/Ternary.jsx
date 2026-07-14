import {Component} from "react";
class Ternary extends Component{
    constructor(){
        super();
        this.state={
            day:"true"
        }
    }
    render(){
        return(
     <>
     {this.state.day? "weekend":"not a week end"}

     </>
        )
    }
}
export default Ternary;