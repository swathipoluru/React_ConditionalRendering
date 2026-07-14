import {Component} from "react";
class Marks extends Component{
    render(){
        var marks=56
        var message=""
        if(marks>=35){
            message="Pass"
        }else{
            message="fail"
        }
        return(
            <>
            <h4>Student Result:{marks}</h4>
            <h4>Student Status :{message}</h4>
            </>
        )
    }
}
export default Marks;