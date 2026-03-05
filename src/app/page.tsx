'use client'
import { useEffect, useState } from "react"
import type { Pais } from "../types"
import { countries} from "@/api/country";
import { CountryCard } from "@/components/CountryCard";

export const App = ()=>{
  const [buscar,setBuscar]=useState<string>("");
  const [mostrarTodos,setMostrarTodos]=useState<Pais[]|null>(null);

  useEffect(()=>{
    countries().then((res)=>{
      setMostrarTodos(res?.data ?? null)
    })
  },[]);

  const filtrar = mostrarTodos? mostrarTodos.filter((c) => c.name.common.toLowerCase().includes(buscar.toLowerCase())):null;

  return (
    <div className="main">
      <h1 >Busqueda de Paises</h1>
      <div className="input">
        <input 
        type="text"
        placeholder="buscar"
        value={buscar}
        onChange={(e)=>setBuscar(e.target.value)}
        />
      </div>
        <div className="body">
        {filtrar?.map((e) => (
        
        <CountryCard key={e.cca3 ?? e.name.common} pais={e} />
       
))}
        </div>
      
    </div>
      )
}

export default App;