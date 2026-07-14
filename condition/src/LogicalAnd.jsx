import {Component} from "react";
class LogicalAnd extends Component{
    constructor(){
        super();
        this.state={
            day:true
        }
    }
    render(){
        return(
       <>
        {this.state.day && <h3>Hello World</h3>}
      </>
        )
    }
}
export default LogicalAnd;
