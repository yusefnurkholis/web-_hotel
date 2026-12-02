"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {initialRooms,initialGuests,initialBookings,Room,Guest,Booking} from "@/lib/data";
type Store={rooms:Room[];guests:Guest[];bookings:Booking[];setRooms:(v:Room[])=>void;setGuests:(v:Guest[])=>void;setBookings:(v:Booking[])=>void;ready:boolean};
const C=createContext<Store|null>(null);
export function HotelProvider({children}:{children:React.ReactNode}){const [rooms,setRooms]=useState(initialRooms),[guests,setGuests]=useState(initialGuests),[bookings,setBookings]=useState(initialBookings),[ready,setReady]=useState(false);useEffect(()=>{try{const r=localStorage.getItem("arunika_rooms"),g=localStorage.getItem("arunika_guests"),b=localStorage.getItem("arunika_bookings");if(r)setRooms(JSON.parse(r));if(g)setGuests(JSON.parse(g));if(b)setBookings(JSON.parse(b));}catch{}setReady(true)},[]);useEffect(()=>{if(ready){localStorage.setItem("arunika_rooms",JSON.stringify(rooms));localStorage.setItem("arunika_guests",JSON.stringify(guests));localStorage.setItem("arunika_bookings",JSON.stringify(bookings))}},[rooms,guests,bookings,ready]);return <C.Provider value={{rooms,guests,bookings,setRooms,setGuests,setBookings,ready}}>{children}</C.Provider>}
export function useHotel(){const c=useContext(C);if(!c)throw new Error("useHotel must be used within HotelProvider");return c}
