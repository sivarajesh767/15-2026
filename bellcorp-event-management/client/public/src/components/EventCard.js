import {Link} from "react-router-dom";

export default function EventCard({event}){
  return(
    <div style={{border:"1px solid gray",margin:10,padding:10}}>
      <h3>{event.name}</h3>
      <p>{event.location}</p>
      <Link to={/event/${event._id}}>View Details </Link>
    </div>
  );
}