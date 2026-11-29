import React, {useState} from "react";
import Button from 'react-bootstrap/Button';

interface TicketCardButtonProps {
  onClick: () => void,
  iconSrc: string,
  alt: string
}
const TicketCardButton : React.FC<TicketCardButtonProps> = (props) => {
  const [buttonClassname, setButtonClassname] = useState("card-button card-button-gray");
  return (
    <Button variant="custom" className="ticket-button" onClick={props.onClick}>
      <img
        src={props.iconSrc}
        className={buttonClassname}
        alt={props.alt}
        height="32"
        width="32"
        onMouseEnter={()=>{setButtonClassname("card-button card-button-white")}}
        onMouseLeave={()=>{setButtonClassname("card-button card-button-gray")}}
      ></img>
    </Button>);
}
export default TicketCardButton;