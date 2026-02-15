import {useEffect,useState,useContext} from "react";
import {useParams} from "react-router-dom";
import api from "../services/api";
import {AuthContext} from "../context/AuthContext";

export default function EventDetails(){
  const {id}=useParams();
  const {user}=useContext(AuthContext);
  const [event,setEvent]=useState(null);

  useEffect(()=>{
    api.get(/events/${id}).then(res=>setEvent(res.data));
  },[id]);

  const register=async()=>{
    await api.post(/register/${id},{},
      {headers:{Authorization:Bearer ${user.token}}}
    );
    alert("Registered!");
  };

  if(!event) return <h3>Loading...</h3>;

  return(
    <div>
      <h2>{event.name}</h2>
      <p>{event.description}</p>
      {user && <button onClick={register}>Register</button>}
    </div>
  );
}