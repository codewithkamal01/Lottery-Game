import { useState } from "react";
import "./lottery.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

function Lottery({ n = 3, winningSum = 15 }) {
  const [ticket, setTicket] = useState(genTicket(n));
  let isWinning = sum(ticket) === winningSum;

  const buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>
      <div>
    <Ticket ticket={ticket}/>
      </div>
      <button onClick={buyTicket}>Buy New Ticket</button>
      <h3>{isWinning && "Congratulations, you won!"}</h3>
    </div>
  );
}

export default Lottery;
