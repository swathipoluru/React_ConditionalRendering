import {Component} from "react";
class Login extends Component{
    constructor(){
        super();
        this.state={
            login:false
        }
    }
    change(){
        this.setState({login:!this.state.login})
    }
    render(){
        return(
            <>
            <h3>{this.state.login? "Welcom To User !" : "Please Login"}</h3>
            <button onClick={()=>{this.change()}}>
                {this.state.login? "logout" : "Login"}

            </button>
            </>

        )
    }
}
export default Login