import TicketNum from "./TicketNum";
import "./ticket.css";

function Ticket({ ticket }) {
  return (
    <div className="ticket">
      {ticket.map((num, index) => (
        <TicketNum num={num} key={index} />
      ))}
    </div>
  );
}

export default Ticket;
