import {Component} from "react";
 class Condition extends Component{
    constructor(){
        super();
        this.state={
            day:false
        }
    }
    render(){
        if(this.state.day){
            return <h3>yes it is Week End</h3>
        }else{
            return <h3>its not a week end</h3>
        }
        
    }
}
export default Condition;