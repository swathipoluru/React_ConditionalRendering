class  Gallary extends Component{

   render(){
     return(
        <>
      <img
          src={this.props.imgSrc}
      
          style={{
            width: "100%",
            height: "150px",
            borderRadius: "10px",
            marginBottom: "10px",
          }}
          />
        
    </>

    )
}
}