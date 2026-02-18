import Card from 'react-bootstrap/Card';

function CategoryCard({fileName,categoryName}) {
  return (
    <Card className="bg-dark text-white" style={{width:"250px",height:"250px",overflow:"hidden"}}>
      <Card.Img src={`public/${fileName}`} alt="Card image" height={"250px"}/>
      <Card.ImgOverlay style={{background:"rgba(0,0,0,0.6)", display:"flex", justifyContent:"center",alignItems:"center" }}>
        <Card.Title style={{fontSize:"35px"}}>{categoryName}</Card.Title>
      </Card.ImgOverlay>
    </Card>
  );
}

export default CategoryCard;